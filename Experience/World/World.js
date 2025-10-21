import * as THREE from 'three';
import Experience from '../Experience.js';
import Room from './Room.js';
import Controls from '../Controls.js';
import Raycaster from '../Raycaster.js';
import Transitions from '../Transitions.js';

export default class World {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.assets = this.experience.assets;
    
    // Attendre que les assets soient chargés
    this.assets.on('ready', () => {
      this.room = new Room();
      this.setHelpers();
      
      // Initialiser les contrôles
      this.controls = new Controls();
      
      // Connecter la vidéo aux contrôles
      if (this.room.videoElement) {
        this.controls.setVideo(this.room.videoElement);
      }

      // Initialiser le raycaster
      this.raycaster = new Raycaster();
      
      // Initialiser les transitions
      this.transitions = new Transitions();
      
      // Attendre un peu que la room soit bien chargée
      setTimeout(() => {
        if (this.room.clickablePanels) {
          this.raycaster.setClickableObjects(this.room.clickablePanels);
        }
      }, 500);
    });
  }

  setHelpers() {
    // HELPERS pour debug - à retirer en production
    //const axesHelper = new THREE.AxesHelper(5);
    //this.scene.add(axesHelper);

    //const gridHelper = new THREE.GridHelper(10, 10);
    //this.scene.add(gridHelper);

    //console.log('✅ Helpers ajoutés (grille + axes)');
  }

createRoom() {
  this.room = new Room();
  this.setHelpers();
  
  // Initialiser les contrôles
  this.controls = new Controls();
  
  // Connecter la vidéo aux contrôles
  if (this.room.videoElement) {
    this.controls.setVideo(this.room.videoElement);
  }

  // Initialiser le raycaster
  this.raycaster = new Raycaster();
  
  // Initialiser les transitions
  this.transitions = new Transitions();
  
  // Attendre un peu que la room soit bien chargée
  setTimeout(() => {
    if (this.room.clickablePanels) {
      this.raycaster.setClickableObjects(this.room.clickablePanels);
    }
  }, 500);
}
  update() {
    if (this.room) {
      this.room.update();
    }
    if (this.raycaster) {
      this.raycaster.update();
    }
  }
}