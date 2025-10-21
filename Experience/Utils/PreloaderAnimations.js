import gsap from 'gsap';

export default class PreloaderAnimations {
  constructor(room, camera, controls, scene) {
    this.room = room;
    this.camera = camera;
    this.controls = controls;
    this.scene = scene;
    
    console.log('🎬 PreloaderAnimations initialisé');
  }

  async playIntroAnimation() {
    console.log('🎬 Début animation intro');
    
    const tempWalls = this.room.actualRoom.getObjectByName('TempWalls');
    
    if (!tempWalls) {
      console.error('❌ TempWalls non trouvé');
      return;
    }
    
    console.log('✅ TempWalls trouvé, début animation');
    
    return new Promise((resolve) => {
      const timeline = gsap.timeline({
        onComplete: () => {
          console.log('✅ Animation terminée');
          
          // Activer les contrôles
          if (this.controls) {
            this.controls.enabled = true;
            console.log('🎮 Contrôles activés');
          }
          
          // Activer les interactions
          if (this.room.enableInteraction) {
            this.room.enableInteraction();
          }
          
          resolve();
        }
      });

      // === PHASE 1 : La pièce grandit (de toute petite à taille normale) ===
      console.log('📈 Phase 1 : Croissance de la pièce');
      timeline.to(this.room.actualRoom.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.5,
        ease: 'back.out(1.2)', // Petit effet rebond
        onStart: () => console.log('🎬 Début croissance'),
        onComplete: () => console.log('✅ Croissance terminée')
      });

      // === PHASE 2 : TempWalls disparaît ===
      console.log('👻 Phase 2 : Disparition TempWalls');
      
      timeline.to(tempWalls.material, {
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        onStart: () => {
          console.log('🎬 Début disparition TempWalls');
          
          // Activer la transparence
          if (Array.isArray(tempWalls.material)) {
            tempWalls.material.forEach(mat => {
              mat.transparent = true;
            });
          } else {
            tempWalls.material.transparent = true;
          }
        },
        onComplete: () => {
          tempWalls.visible = false;
          console.log('✅ TempWalls caché');
        }
      }, '-=0.5'); // Commence 0.5s avant la fin de la croissance
    });
  }
}