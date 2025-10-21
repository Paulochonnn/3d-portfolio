import * as THREE from 'three';
import Experience from './Experience.js';

export default class Controls {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    
    this.isNightMode = false;
    this.isAudioEnabled = false;
    
    this.video = null; 
    
    this.setupButtons();
  }

  setupButtons() {
    // Bouton Jour/Nuit
    this.modeButton = document.getElementById('toggleMode');
    this.modeButton.addEventListener('click', () => this.toggleMode());
    
    // Bouton Audio
    this.audioButton = document.getElementById('toggleAudio');
    this.audioButton.addEventListener('click', () => this.toggleAudio());
    
    console.log('🎮 Contrôles initialisés');
  }

  toggleMode() {
    this.isNightMode = !this.isNightMode;
    
    // Toggle le switch visuellement
    const toggleSwitch = this.modeButton.querySelector('.toggle-switch');
    toggleSwitch.classList.toggle('active');
    
    if (this.isNightMode) {
      this.switchToNight();
    } else {
      this.switchToDay();
    }
  }

  switchToNight() {
    console.log('🌙 Passage en mode Nuit');
    
    // Ajouter la classe night-mode au body
    document.body.classList.add('night-mode');
    
    // Changer la couleur de fond de la scène
    this.scene.background = new THREE.Color(0x3a332a);
    
    // Ajuster les lumières (on va les récupérer depuis Room)
    this.experience.world.room.setNightLights();
  }

  switchToDay() {
    console.log('☀️ Passage en mode Jour');
    
    // Retirer la classe night-mode du body
    document.body.classList.remove('night-mode');
    
    // Changer la couleur de fond de la scène
    this.scene.background = new THREE.Color(0xe8d4af);
    
    // Ajuster les lumières
    this.experience.world.room.setDayLights();
  }

  toggleAudio() {
    this.isAudioEnabled = !this.isAudioEnabled;
    
    // Toggle le switch visuellement
    const toggleSwitch = this.audioButton.querySelector('.toggle-switch');
    toggleSwitch.classList.toggle('active');
    
    if (this.video) {
      if (this.isAudioEnabled) {
        // Activer l'audio
        this.video.muted = false;
        this.video.volume = 0.5; // Ajuste le volume ici (0.0 à 1.0)
        console.log('🔊 Audio activé');
      } else {
        // Désactiver l'audio
        this.video.muted = true;
        console.log('🔇 Audio désactivé');
      }
    }
  }

  setVideo(video) {
    this.video = video;
  }
}