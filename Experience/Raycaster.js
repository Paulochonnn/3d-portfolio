import * as THREE from 'three';
import Experience from './Experience.js';
import gsap from 'gsap';

export default class Raycaster {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.camera = this.experience.camera;
    this.canvas = this.experience.canvas;
    
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    
    // Objets cliquables
    this.clickableObjects = [];
    
    // Objet actuellement survolé
    this.hoveredObject = null;
    
    // Positions/rotations originales des panneaux
    this.originalStates = new Map();
    
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Suivre la position de la souris
    this.canvas.addEventListener('mousemove', (event) => {
      this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Détecter les clics
    this.canvas.addEventListener('click', () => {
      this.checkIntersections(true);
    });

    // Changer le curseur
    this.canvas.style.cursor = 'default';

    console.log('🎯 Raycaster initialisé');
  }

  setClickableObjects(objects) {
    this.clickableObjects = objects;
    
    // Sauvegarder les états originaux
    objects.forEach(obj => {
      this.originalStates.set(obj.uuid, {
        scale: obj.scale.clone(),
        position: obj.position.clone()
      });
    });
    
    console.log('📦 Objets cliquables enregistrés:', this.clickableObjects.length);
  }

  checkIntersections(isClick = false) {
    // Mettre à jour le raycaster
    this.raycaster.setFromCamera(this.mouse, this.camera);

    // Chercher les intersections
    const intersects = this.raycaster.intersectObjects(this.clickableObjects, true);

    if (intersects.length > 0) {
      const clickedObject = intersects[0].object;
      
      // Remonter jusqu'au parent nommé (le panneau)
      let parentObject = clickedObject;
      while (parentObject.parent && !parentObject.name.includes('panneau')) {
        parentObject = parentObject.parent;
      }

      if (isClick) {
        console.log('🖱️ Clic sur:', parentObject.name || clickedObject.name);
        this.handlePanelClick(parentObject.name || clickedObject.name);
      } else {
        // Survol
        this.handleHover(parentObject);
      }
    } else {
      // Pas de survol
      this.handleHover(null);
    }
  }

  handleHover(object) {
    // Si on survole un nouvel objet
    if (object && object !== this.hoveredObject) {
      // Remettre l'ancien objet à sa taille normale
      if (this.hoveredObject) {
        this.resetObjectState(this.hoveredObject);
      }
      
      // Agrandir le nouvel objet
      this.hoveredObject = object;
      this.scaleObject(object, 1.1); // Agrandir de 10%
      this.canvas.style.cursor = 'pointer';
      
    } else if (!object && this.hoveredObject) {
      // On ne survole plus rien
      this.resetObjectState(this.hoveredObject);
      this.hoveredObject = null;
      this.canvas.style.cursor = 'default';
    }
  }

  scaleObject(object, scaleFactor) {
    const original = this.originalStates.get(object.uuid);
    if (original) {
      // Animation douce vers la nouvelle taille
      gsap.to(object.scale, {
        x: original.scale.x * scaleFactor,
        y: original.scale.y * scaleFactor,
        z: original.scale.z * scaleFactor,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  }

  resetObjectState(object) {
    const original = this.originalStates.get(object.uuid);
    if (original) {
      // Animation douce vers la taille originale
      gsap.to(object.scale, {
        x: original.scale.x,
        y: original.scale.y,
        z: original.scale.z,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  }

    handlePanelClick(panelName) {
    console.log('📌 Panneau cliqué:', panelName);
    
    if (panelName.includes('work')) {
        this.experience.world.transitions.openPanel('work');
    } else if (panelName.includes('about')) {
        this.experience.world.transitions.openPanel('about');
    } else if (panelName.includes('contact')) {
        this.experience.world.transitions.openPanel('contact');
    }
    }

  update() {
    // Vérifier le survol à chaque frame
    this.checkIntersections(false);
  }
}