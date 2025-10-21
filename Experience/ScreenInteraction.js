// Experience/Utils/ScreenInteraction.js

import * as THREE from 'three';
import Experience from '../Experience.js';

export default class ScreenInteraction {
  constructor() {
    this.experience = new Experience();
    this.camera = this.experience.camera;
    this.room = this.experience.world.room;
    
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    
    this.isInteractionEnabled = false;
    
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    window.addEventListener('click', (event) => this.onClick(event));
    window.addEventListener('mousemove', (event) => this.onMouseMove(event));
  }
  
  onClick(event) {
    if (!this.isInteractionEnabled) return;
    if (!this.room.screenSphere) return;
    
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    this.raycaster.setFromCamera(this.mouse, this.camera);
    
    const intersects = this.raycaster.intersectObject(this.room.screenSphere);
    
    if (intersects.length > 0) {
      const uv = intersects[0].uv;
      console.log('📍 Position cliquée - X:', uv.x.toFixed(2), 'Y:', uv.y.toFixed(2));
      
      if (this.room.socialMediaLinks) {
        this.room.socialMediaLinks.forEach(link => {
          if (this.isPointInBounds(uv, link.uvBounds)) {
            console.log('🔗 Clic sur:', link.name);
            window.open(link.url, '_blank');
          }
        });
      }
    }
  }
  
  onMouseMove(event) {
    if (!this.isInteractionEnabled) return;
    if (!this.room.screenSphere) return;
    
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObject(this.room.screenSphere);
    
    if (intersects.length > 0) {
      const uv = intersects[0].uv;
      
      let isOverLink = false;
      if (this.room.socialMediaLinks) {
        this.room.socialMediaLinks.forEach(link => {
          if (this.isPointInBounds(uv, link.uvBounds)) {
            isOverLink = true;
          }
        });
      }
      
      document.body.style.cursor = isOverLink ? 'pointer' : 'default';
    } else {
      document.body.style.cursor = 'default';
    }
  }
  
  isPointInBounds(uv, bounds) {
    return uv.x >= bounds.xMin && 
           uv.x <= bounds.xMax && 
           uv.y >= bounds.yMin && 
           uv.y <= bounds.yMax;
  }
  
  enable() {
    this.isInteractionEnabled = true;
    console.log('✅ Interaction écran activée');
  }
  
  disable() {
    this.isInteractionEnabled = false;
    document.body.style.cursor = 'default';
    console.log('❌ Interaction écran désactivée');
  }
}