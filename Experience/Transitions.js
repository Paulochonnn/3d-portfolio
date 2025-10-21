import gsap from 'gsap';
import Experience from './Experience.js';
import * as THREE from 'three';

export default class Transitions {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.camera = this.experience.camera;
    this.room = this.experience.world.room;
    
    // Éléments DOM
    this.contentPanel = document.getElementById('contentPanel');
    this.panelTitle = document.getElementById('panelTitle');
    this.panelContent = document.getElementById('panelContent');
    this.closeBtn = document.getElementById('closeBtn');
    this.introSection = document.getElementById('introSection');
    this.portfolioText = document.getElementById('portfolioText');
    
    this.controlsContainer = document.querySelector('.controls');
    
    // États
    this.isPanelOpen = false;
    this.currentPanel = null;
    this.currentSection = 0;
    this.isScrolling = false;

    // ✅ Sauvegarder TOUTES les positions initiales (UNE SEULE FOIS)
    this.initialCameraPosition = this.camera.position.clone();
    this.initialCameraLookAt = this.experience.controls.target.clone();
    this.initialRoomPosition = this.room.actualRoom.position.clone();
    this.initialRoomRotation = this.room.actualRoom.rotation.clone();

    this.initializePanel();
    
    this.discColor = 0xFFE4B5;
    
    this.panelData = {
      work: {
        sections: [
          {
            title: 'My Work',
            content: `
              <p>I'm currently building my portfolio with interactive 3D web experiences.</p>
              
              <h3>What I'm Working On</h3>
              <p>This portfolio website you're exploring right now! It's my first major project combining Three.js, GSAP, and interactive 3D elements. I'm learning by doing, creating an immersive experience to showcase my journey into front-end development.</p>
              
              <h3>Technical Stack</h3>
              <ul>
                <li><strong>Three.js</strong> - Real-time 3D rendering for the interactive room</li>
                <li><strong>GSAP</strong> - Smooth scroll-based animations</li>
                <li><strong>Blender</strong> - 3D modeling and scene creation</li>
                <li><strong>Vanilla JavaScript</strong> - Core functionality and interactions</li>
              </ul>
              
              <h3>Coming Soon</h3>
              <p>I'm actively working on new projects that will showcase my skills in 3D web development. Stay tuned for updates as I continue learning and building!</p>
              
              <p class="scroll-hint">👇 Scroll to learn more about me</p>
            `
          },
          {
            title: 'About Me',
            position: 'right',
            content: `
              <p>23-year-old general engineer turned front-end developer, passionate about merging creativity and technology.</p>
              
              <h3>My Journey</h3>
              <p>After graduating as an engineer in France, I pivoted towards cloud computing and emerging technologies with one goal in mind: working in AI. This transition naturally led me to web development, where I can combine my passion for visual creation with my technical skills.</p>
              
              <h3>From CAD to Web 3D</h3>
              <p>My engineering background taught me to model complex 3D parts (SolidWorks, Catia) and programming fundamentals. Today, I'm transferring these skills to the web with Blender and Three.js to create immersive interactive experiences.</p>
              
              <h3>My Vision</h3>
              <p>Always drawn to drawing and visual creation, I'm learning to become a front-end developer with a specialty: integrating 3D into elegant and interactive websites. I'm currently expanding my skills with GSAP for smooth and captivating animations.</p>
              
              <h3>Beyond Code</h3>
              <p>Passionate about cinema, I draw inspiration from cinematography and visual storytelling to create engaging web experiences that tell a story.</p>
              
              <p class="scroll-hint">👇 Continue to contact me</p>
            `
          },
          {
            zoomOnly: true,
            targetScreen: 'screen1'
          }
        ]
      },
      about: {
        sections: [
          {
            title: 'About Me',
            content: `
              <p>23-year-old general engineer turned front-end developer, passionate about merging creativity and technology.</p>
              
              <h3>My Journey</h3>
              <p>After graduating as an engineer in France, I pivoted towards cloud computing and emerging technologies with one goal in mind: working in AI. This transition naturally led me to web development, where I can combine my passion for visual creation with my technical skills.</p>
              
              <h3>From CAD to Web 3D</h3>
              <p>My engineering background taught me to model complex 3D parts (SolidWorks, Catia) and programming fundamentals. Today, I'm transferring these skills to the web with Blender and Three.js to create immersive interactive experiences.</p>
              
              <h3>My Vision</h3>
              <p>Always drawn to drawing and visual creation, I'm learning to become a front-end developer with a specialty: integrating 3D into elegant and interactive websites. I'm currently expanding my skills with GSAP for smooth and captivating animations.</p>
              
              <h3>Beyond Code</h3>
              <p>Passionate about cinema, I draw inspiration from cinematography and visual storytelling to create engaging web experiences that tell a story.</p>
              
              <p class="scroll-hint">👇 Scroll to contact me</p>
            `
          },
          {
            zoomOnly: true,
            targetScreen: 'screen1'
          }
        ]
      },
      contact: {
        sections: [
          {
            zoomOnly: true,
            targetScreen: 'screen1'
          }
        ]
      }
    };

    this.setupEventListeners();
    
    console.log('🎬 Transitions initialisées');
  }

  initializePanel() {
    gsap.set(this.contentPanel, {
      y: '110%'
    });
  }

setupEventListeners() {
  this.closeBtn.addEventListener('click', () => this.closePanel());
  

 
  window.addEventListener('wheel', (e) => {
    // Seulement si un panneau est ouvert
    if (this.isPanelOpen) {
      this.handleScroll(e);
    }
  });
  
}
handleScroll(e) {
  if (this.isScrolling) return;

  const sections = this.panelData[this.currentPanel]?.sections;
  if (!sections) return;

  const scrollAtBottom = this.contentPanel.scrollTop + this.contentPanel.clientHeight >= this.contentPanel.scrollHeight - 50;
  const scrollAtTop = this.contentPanel.scrollTop <= 50;
  
  
  const isZoomSection = sections[this.currentSection]?.zoomOnly;

  if (e.deltaY > 0 && scrollAtBottom && this.currentSection < sections.length - 1) {
    e.preventDefault();
    this.nextSection();
  }

 
  if (e.deltaY < 0 && (scrollAtTop || isZoomSection)) {
    // Si on est sur un zoom à la section 0, on peut quand même revenir
    if (isZoomSection && this.currentSection === 0) {
      e.preventDefault();
      this.previousSection();
    }
    // Sinon, comportement normal (il faut être après la section 0)
    else if (this.currentSection > 0) {
      e.preventDefault();
      this.previousSection();
    }
  }
}
  nextSection() {
    if (this.isScrolling) return;
    this.isScrolling = true;

    const sections = this.panelData[this.currentPanel].sections;
    this.currentSection++;

    if (this.currentSection >= sections.length) {
      this.currentSection = sections.length - 1;
      this.isScrolling = false;
      return;
    }

    const nextSectionData = sections[this.currentSection];
    
    console.log('🚀 Début animation nextSection');
    console.log('Section actuelle:', this.currentSection - 1, '→ Section suivante:', this.currentSection);
    
    this.experience.controls.enabled = false;
    
    if (nextSectionData.zoomOnly) {
      this.zoomToScreen(nextSectionData.targetScreen);
      return;
    }
    
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: () => { 
        this.isScrolling = false;
        this.experience.controls.enabled = true;
        console.log('✅ Section affichée:', this.currentSection, nextSectionData.title);
      }
    });

    tl.to(this.contentPanel, {
      y: '-150%',
      duration: 0.8,
      ease: 'power2.in'
    });

    
    const screenWorldPos = new THREE.Vector3();
    if (this.room.screenSphere) {
      this.room.screenSphere.getWorldPosition(screenWorldPos);
    }

    tl.to(this.camera.position, {
      x: 1.5,
      y: 2.2,
      z: 2.2,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        // Regarder l'écran au lieu du point arbitraire
        const target = this.room.screenSphere 
          ? screenWorldPos 
          : new THREE.Vector3(-1, 0.3, 0); // Fallback si pas de sphère
        this.camera.lookAt(target);
      }
}, 0);

    tl.to(this.room.actualRoom.position, {
      x: -0.5,
      z : 0.5,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0);

    tl.to(this.room.actualRoom.rotation, {
      y: 0.2,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0);

    tl.call(() => {
      gsap.set(this.contentPanel, { 
        clearProps: 'transform'
      });
      
      if (nextSectionData.position === 'right') {
        this.contentPanel.style.left = 'auto';
        this.contentPanel.style.right = '20px';
        this.contentPanel.style.top = '-60px';
        this.contentPanel.style.bottom = 'auto';
        this.contentPanel.style.height = 'calc(90vh + 60px)';
      } else {
        this.contentPanel.style.left = '20px';
        this.contentPanel.style.right = 'auto';
        this.contentPanel.style.top = '-60px';
        this.contentPanel.style.bottom = 'auto';
        this.contentPanel.style.height = 'calc(90vh + 60px)';
      }

      this.panelTitle.textContent = nextSectionData.title;
      this.panelContent.innerHTML = nextSectionData.content;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      this.contentPanel.scrollTop = 0;
      
      gsap.set(this.contentPanel, {
        y: '-110%'
      });
    });

    tl.to(this.contentPanel, { 
      y: '0%',
      duration: 1, 
      ease: 'power2.out' 
    });
  }
zoomToScreen(screenName) {
  console.log('🎯 Zoom sur', screenName);
  this.savedCamPos = this.camera.position.clone();
  this.savedLookAt = this.experience.controls.target.clone();
  if (!this.room.screenSphere) {
    console.error('⚠️ Sphère non trouvée');
    this.isScrolling = false;
    return;
  }

  //  Désactiver les contrôles
  if (this.experience.controls) {
    this.experience.controls.enabled = false;
    this.experience.controls.minDistance = 0;
    this.experience.controls.maxDistance = Infinity;
  }

  //  Position MONDIALE de la sphère
  const screenWorldPos = new THREE.Vector3();
  this.room.screenSphere.getWorldPosition(screenWorldPos);

  //  Direction "devant" l’écran
  const screenLocalDirection = new THREE.Vector3(1, 0, 0);
  const roomQuaternion = new THREE.Quaternion();
  this.room.actualRoom.getWorldQuaternion(roomQuaternion);
  const screenWorldDirection = screenLocalDirection.clone().applyQuaternion(roomQuaternion);

  //  Distance devant l’écran
  const distance = 0.4;

  //  Position finale
  const camTarget = new THREE.Vector3().copy(screenWorldPos)
    .add(screenWorldDirection.clone().multiplyScalar(distance));

  const startPos = this.camera.position.clone();
  const startLookAt = this.experience.controls.target.clone();

  console.log('📸 [ZOOM IN - START]');
  console.log('Camera start position:', startPos);
  console.log('Camera start lookAt:', startLookAt);

  //  Point de contrôle Bézier
  const controlPoint = new THREE.Vector3(
    (startPos.x + camTarget.x) / 2 + 1,
    (startPos.y + camTarget.y) / 2,
    (startPos.z + camTarget.z) / 2
  );

  const progress = { value: 0, lookValue: 0 };

  const tl = gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => { 
      this.isScrolling = false;
      if (this.experience.controls) this.experience.controls.enabled = true;
      //  ACTIVER l'interaction via room
      if (this.room) {
        this.room.enableInteraction();
      }
      
      if (this.room && this.room.enableInteraction) {
        this.room.enableInteraction();
      }

      console.log('📸 [ZOOM IN - END]');
      
      
      console.log('📸 [ZOOM IN - END]');
      console.log('Camera final position:', this.camera.position.clone());
      console.log('Camera final lookAt:', screenWorldPos);
      console.log('Room position:', this.room.actualRoom.position.clone());
      console.log('Room rotation:', this.room.actualRoom.rotation.clone());
    }
  });

  //  Masquer le panneau
  tl.to(this.contentPanel, {
    y: '-150%',
    opacity: 0,
    duration: 0.8,
    ease: 'power2.in'
  }, 0);

  //  Animation de position (courbe Bézier)
  tl.to(progress, {
    value: 1,
    duration: 3,
    ease: 'power2.inOut',
    onUpdate: () => {
      const t = progress.value;
      const mt = 1 - t;
      const mt2 = mt * mt;
      const t2 = t * t;

      const newPos = new THREE.Vector3(
        mt2 * startPos.x + 2 * mt * t * controlPoint.x + t2 * camTarget.x,
        mt2 * startPos.y + 2 * mt * t * controlPoint.y + t2 * camTarget.y,
        mt2 * startPos.z + 2 * mt * t * controlPoint.z + t2 * camTarget.z
      );
      
      this.camera.position.copy(newPos);
    }
  }, 0);

  //  Animation du regard
  tl.to(progress, {
    lookValue: 1,
    duration: 3,
    ease: 'sine.inOut',
    onUpdate: () => {
      const lookTarget = new THREE.Vector3().lerpVectors(startLookAt, screenWorldPos, progress.lookValue);
      this.camera.lookAt(lookTarget);
      if (this.experience.controls) {
        this.experience.controls.target.copy(lookTarget);
        this.experience.controls.update();
      }
    },
    onComplete: () => {
      this.camera.position.copy(camTarget);
      this.camera.lookAt(screenWorldPos);
      if (this.experience.controls) {
        this.experience.controls.target.copy(screenWorldPos);
        this.experience.controls.update();
      }

      //  Sauvegarde pour le retour
      this.lastZoomTarget = {
        cameraPos: camTarget.clone(),
        lookAt: screenWorldPos.clone(),
        roomPos: this.room.actualRoom.position.clone(),
        roomRot: this.room.actualRoom.rotation.clone()
      };
    }
  }, 0);
}

zoomOut() {
  console.log('⬅️ Retour depuis le zoom vers section 2');
  

    if (this.experience.screenInteraction) {
    this.experience.screenInteraction.disable();
  }
  if (this.experience.controls) this.experience.controls.enabled = false;

  //  Position mondiale de l'écran
  const screenWorldPos = new THREE.Vector3();
  if (this.room.screenSphere) this.room.screenSphere.getWorldPosition(screenWorldPos);

  //  Position finale (section 2)

  const endCamPos = this.savedCamPos ? this.savedCamPos.clone() : new THREE.Vector3(1.5, 2.2, 2.2);
  const section2LookAt = this.savedLookAt ? this.savedLookAt.clone() : new THREE.Vector3(0, 0.7, 0.2);


  //  Capture des points de départ
  const startPos = this.camera.position.clone();
  const startLookAt = this.experience.controls.target.clone();

  console.log('📸 [ZOOM OUT - START]');
  console.log('Camera start position:', startPos);
  console.log('Camera start lookAt:', startLookAt);

  //  Point de contrôle (milieu de la courbe)
  const controlPoint = new THREE.Vector3(
    (startPos.x + endCamPos.x) / 2 + 1,
    (startPos.y + endCamPos.y) / 2,
    (startPos.z + endCamPos.z) / 2
  );

  const progress = { value: 0, lookValue: 0 };

  const tl = gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => { 
      this.isScrolling = false;
      this.experience.controls.enabled = true;

      console.log('📸 [ZOOM OUT - END]');
      console.log('Camera final position:', this.camera.position.clone());
      console.log('Camera final lookAt:', section2LookAt.clone());
      console.log('Room position:', this.room.actualRoom.position.clone());
      console.log('Room rotation:', this.room.actualRoom.rotation.clone());

      const distance = this.camera.position.distanceTo(endCamPos);
      console.log(`📏 Camera deviation from target: ${distance.toFixed(5)}`);
    }
  });

  //  Réapparition du panneau
  tl.to(this.contentPanel, {
    y: '-150%',
    opacity: 0,
    duration: 0.6,
    ease: 'power2.in'
  }, 0);

  //  Animation de position (Bézier inverse)
  tl.to(progress, {
    value: 1,
    duration: 3,
    ease: 'power2.inOut',
    onUpdate: () => {
      const t = progress.value;
      const mt = 1 - t;
      const mt2 = mt * mt;
      const t2 = t * t;

      const newPos = new THREE.Vector3(
        mt2 * startPos.x + 2 * mt * t * controlPoint.x + t2 * endCamPos.x,
        mt2 * startPos.y + 2 * mt * t * controlPoint.y + t2 * endCamPos.y,
        mt2 * startPos.z + 2 * mt * t * controlPoint.z + t2 * endCamPos.z
      );

      this.camera.position.copy(newPos);
    }
  }, 0);

  //  Animation du regard (inverse)
  tl.to(progress, {
    lookValue: 1,
    duration: 3,
    ease: 'sine.inOut',
    onUpdate: () => {
      const lookTarget = new THREE.Vector3().lerpVectors(
        startLookAt,
        section2LookAt,
        progress.lookValue
      );

      this.camera.lookAt(lookTarget);

      if (this.experience.controls) {
        this.experience.controls.target.copy(lookTarget);
        this.experience.controls.update();
      }
    }
  }, 0);

  //  Room retour section 2
  tl.to(this.room.actualRoom.position, {
    x: -0.5,
    z: 0.5,
    duration: 1.5,
    ease: 'power2.inOut'
  }, 0);

  tl.to(this.room.actualRoom.rotation, {
    y: 0.2,
    duration: 1.5,
    ease: 'power2.inOut'
  }, 0);

  //  Réafficher le panneau à la fin
  tl.call(() => {
    const prevSectionData = this.panelData[this.currentPanel].sections[this.currentSection];

    gsap.set(this.contentPanel, { clearProps: 'transform, opacity' });
    this.contentPanel.style.left = 'auto';
    this.contentPanel.style.right = '20px';
    this.contentPanel.style.top = '-60px';
    this.contentPanel.style.bottom = 'auto';
    this.contentPanel.style.height = 'calc(90vh + 60px)';

    this.panelTitle.textContent = prevSectionData.title;
    this.panelContent.innerHTML = prevSectionData.content;
    if (typeof lucide !== 'undefined') lucide.createIcons();

    this.contentPanel.scrollTop = 0;
    gsap.set(this.contentPanel, { y: '-110%', opacity: 1 });

    tl.to(this.contentPanel, {
      y: '0%',
      opacity: 1,
      duration: 1,
      ease: 'power2.out'
    });
  });
}




previousSection() {
  if (this.isScrolling) return;
  this.isScrolling = true;

  this.experience.controls.enabled = false;

  const sections = this.panelData[this.currentPanel].sections;
  const wasZoomSection = sections[this.currentSection]?.zoomOnly;
  
 
  if (wasZoomSection && this.currentSection === 0) {
    console.log('⬅️ Retour depuis zoom section 0 → Fermeture du panneau');
    this.zoomOutToInitial();
    return;
  }
  
  if (wasZoomSection) {
    this.currentSection--;
    this.zoomOut();
    return; 
  }

  this.currentSection--;
  if (this.currentSection < 0) {
    this.currentSection = 0;
    this.isScrolling = false;
    this.experience.controls.enabled = true;
    return;
  }

  const prevSectionData = sections[this.currentSection];

  console.log('⬅️ Retour à la section:', this.currentSection);

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    onComplete: () => { 
      this.isScrolling = false;
      this.experience.controls.enabled = true;
      console.log('✅ Retour section:', this.currentSection);
    }
  });

  if (!wasZoomSection) {
    tl.to(this.contentPanel, {
      y: '150%',
      duration: 0.8,
    });
  }

  if (this.currentSection === 0) {
    tl.to(this.camera.position, {
      x: 5,
      y: 3.5,
      z: 5.5,
      duration: 1.2,
      onUpdate: () => this.camera.lookAt(0, 0, 0)
    }, wasZoomSection ? 0 : "-=0.6");

    tl.to(this.room.actualRoom.position, {
      x: 2,
      z : 0,
      duration: 1.2,
      ease: 'power2.inOut'
    }, wasZoomSection ? 0 : "-=1.2");

    if (!wasZoomSection) {
      tl.to(this.room.actualRoom.rotation, {
        y: -0.3,
        duration: 1.2,
        ease: 'power2.inOut'
      }, "-=1.2");
    }
  } else {
    tl.to(this.camera.position, {
      x: 1.5,
      y: 2.2,
      z: 2.2,
      duration: 1.2,
      onUpdate: () => {
        const target = new THREE.Vector3(-1, 0.3, 0);
        this.camera.lookAt(target);
      }
    }, wasZoomSection ? 0 : "-=0.6");

    tl.to(this.room.actualRoom.position, {
      x: -0.5,
      z: 0.5,
      duration: 1.2,
      ease: 'power2.inOut'
    }, wasZoomSection ? 0 : "-=1.2");

    if (!wasZoomSection) {
      tl.to(this.room.actualRoom.rotation, {
        y: 0.2,
        duration: 1.2,
        ease: 'power2.inOut'
      }, "-=1.2");
    }
  }

  tl.call(() => {
    gsap.set(this.contentPanel, { 
      clearProps: 'transform'
    });
    
    this.contentPanel.style.left = '20px';
    this.contentPanel.style.right = 'auto';
    this.contentPanel.style.top = 'auto';
    this.contentPanel.style.bottom = '-60px';
    this.contentPanel.style.height = 'calc(90vh + 60px)';
    
    this.panelTitle.textContent = prevSectionData.title;
    this.panelContent.innerHTML = prevSectionData.content;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    this.contentPanel.scrollTop = 0;
    
    gsap.set(this.contentPanel, {
      y: '110%'
    });
  });

  tl.to(this.contentPanel, {
    y: '0%',
    duration: 1,
    ease: 'power2.out'
  });
}

openPanel(panelName) {
  console.log('🔓 openPanel appelé pour:', panelName);
  console.log('  isPanelOpen?', this.isPanelOpen);
  console.log('  currentPanel:', this.currentPanel);
  console.log('  Panel classList:', this.contentPanel.classList);
  console.log('  Panel opacity:', window.getComputedStyle(this.contentPanel).opacity);
  console.log('  Panel display:', window.getComputedStyle(this.contentPanel).display);
  
  if (this.isPanelOpen) {
    console.log('❌ Panneau déjà ouvert, sortie');
    return;
  }

  const data = this.panelData[panelName];
  if (!data) return;

  const firstSection = data.sections[0];

  //  Marquer le panneau comme ouvert AVANT tout
  this.isPanelOpen = true;
  this.currentPanel = panelName;
  this.currentSection = 0;

  
  if (firstSection.zoomOnly) {
    console.log('🎯 Panneau', panelName, '→ Zoom direct vers', firstSection.targetScreen);
    
    this.isScrolling = true;
    
    // Cacher les éléments de l'interface
    gsap.to([this.introSection, this.portfolioText], { opacity: 0, duration: 0.3 });
    if (this.controlsContainer) {
      gsap.to(this.controlsContainer, { opacity: 0, duration: 0.3, pointerEvents: 'none' });
    }
    
    //  IMPORTANT : Initialiser le panneau même si on ne l'affiche pas tout de suite
    this.contentPanel.classList.add('active');
    gsap.set(this.contentPanel, {
      y: '110%',
      opacity: 0
    });
    
    // Lancer directement le zoom
    this.zoomToScreen(firstSection.targetScreen);
    return;
  }

  //  Si ce n'est pas un zoom, comportement normal
  this.experience.controls.enabled = false;

  this.panelTitle.textContent = firstSection.title;
  this.panelContent.innerHTML = firstSection.content;
  
  if (this.room.coloredPlane && this.room.coloredPlane.material) {
    this.room.coloredPlane.material.needsUpdate = true;
  }
  
  if (typeof lucide !== 'undefined') lucide.createIcons();

  this.contentPanel.classList.add('active');
  
  //  RESET de l'opacity à 1 
  gsap.set(this.contentPanel, {
    opacity: 1
  });
  
  //  MODIFICATION : Vérifier si c'est le panneau "about"
  if (panelName === 'about') {
    // Position à droite pour About
    this.contentPanel.style.left = 'auto';
    this.contentPanel.style.right = '20px';
    this.contentPanel.style.top = '-60px';
    this.contentPanel.style.bottom = 'auto';
    this.contentPanel.style.height = 'calc(90vh + 60px)';
    
    gsap.set(this.contentPanel, {
      y: '-110%'
    });
  } else {
    // Position à gauche en bas pour les autres (work)
    this.contentPanel.style.left = '20px';
    this.contentPanel.style.right = 'auto';
    this.contentPanel.style.top = 'auto';
    this.contentPanel.style.bottom = '-60px';
    this.contentPanel.style.height = 'calc(90vh + 60px)';
    
    gsap.set(this.contentPanel, {
      y: '110%'
    });
  }

  gsap.to([this.introSection, this.portfolioText], { opacity: 0, duration: 0.3 });
  if (this.controlsContainer) {
    gsap.to(this.controlsContainer, { opacity: 0, duration: 0.3, pointerEvents: 'none' });
  }

  const tl = gsap.timeline({
    onComplete: () => {
      this.experience.controls.enabled = true;
      console.log('📂 Panneau ouvert');
    }
  });
  
  tl.to(this.room.coloredPlane.scale, {
    x: 300, y: 300, z: 300,
    duration: 1.2, ease: 'power2.inOut'
  });

  
  if (panelName === 'about') {
    // Position section 2 (About Me) - zoom sur la gauche
    const screenWorldPos = new THREE.Vector3();
    if (this.room.screenSphere) {
      this.room.screenSphere.getWorldPosition(screenWorldPos);
    }

    tl.to(this.room.actualRoom.position, {
      x: -0.5,
      z: 0.5,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0)
    .to(this.room.actualRoom.rotation, {
      y: 0.2,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0)
    .to(this.camera.position, {
      x: 1.5,
      y: 2.2,
      z: 2.2,
      duration: 1.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        const target = this.room.screenSphere 
          ? screenWorldPos 
          : new THREE.Vector3(-1, 0.3, 0);
        this.camera.lookAt(target);
      }
    }, 0);
  } else {
    // Position section 1 (My Work) - vue large à droite
    tl.to(this.room.actualRoom.position, {
      x: 2.5,
      z: 0,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0)
    .to(this.room.actualRoom.rotation, {
      y: -0.3,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0)
    .to(this.camera.position, {
      x: this.camera.position.x + 1,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 0);
  }

  tl.to(this.contentPanel, {
    y: '0%',
    duration: 0.8, 
    ease: 'power2.out'
  }, 0.4);
}
closePanel() {
  if (!this.isPanelOpen) return;
  if (this.experience.screenInteraction) {
    this.experience.screenInteraction.disable();
  }
  this.experience.controls.enabled = false;

  const tl = gsap.timeline({
    onComplete: () => {
      this.isPanelOpen = false;
      this.currentPanel = null;
      this.currentSection = 0;
      
      this.contentPanel.classList.remove('active');
      
      gsap.set(this.contentPanel, {
        y: '110%'
      });
      
      this.contentPanel.style.left = '20px';
      this.contentPanel.style.right = 'auto';
      this.contentPanel.style.top = 'auto';
      this.contentPanel.style.bottom = '-60px';
      
      this.experience.controls.enabled = true;
      console.log('❌ Panneau fermé');
    }
  });

  tl.to(this.contentPanel, {
    y: '110%',
    duration: 0.6,
    ease: 'power2.in'
  })
  .to(this.room.actualRoom.position, {
    x: this.initialRoomPosition.x,
    y: this.initialRoomPosition.y,
    z: this.initialRoomPosition.z,
    duration: 1.2,
    ease: 'power2.inOut'
  }, 0.2)
  .to(this.room.actualRoom.rotation, {
    y: this.initialRoomRotation.y,  
    x: this.initialRoomRotation.x,
    z: this.initialRoomRotation.z,
    duration: 1,
    ease: 'power2.inOut'
  }, 0.2)
  .to(this.camera.position, {
    x: this.initialCameraPosition.x,
    y: this.initialCameraPosition.y,
    z: this.initialCameraPosition.z,
    duration: 1,
    ease: 'power2.inOut',
    onUpdate: () => this.camera.lookAt(this.initialCameraLookAt)
  }, 0.2)
  .to(this.room.coloredPlane.scale, {
    x: 0, y: 0, z: 0,
    duration: 0.8,
    ease: 'power2.inOut'
  }, 0.3)
  .to([this.introSection, this.portfolioText], {
    opacity: 1,
    duration: 0.5
  }, 0.5);
  
  if (this.controlsContainer) {
    tl.to(this.controlsContainer, {
      opacity: 1,
      duration: 0.5,
      pointerEvents: 'auto'
    }, 0.5);
  }
}
zoomOutToInitial() {
  console.log('⬅️ Retour depuis le zoom vers la position initiale');

  //  METTRE À FALSE IMMÉDIATEMENT
  this.isPanelOpen = false;
  this.currentPanel = null;
  this.currentSection = 0;
  this.contentPanel.classList.remove('active');

  if (this.experience.screenInteraction) {
    this.experience.screenInteraction.disable();
  }
  if (this.experience.controls) this.experience.controls.enabled = false;

  //  Point de DÉPART (position actuelle)
  const startPos = this.camera.position.clone();
  const startLookAt = this.experience.controls.target.clone();

  //  Point d'ARRIVÉE (en dur)
  const endPos = new THREE.Vector3(5, 3.5, 5.5);
  const endLookAt = this.initialCameraLookAt;

  //  Point de contrôle Bézier (milieu de la courbe)
  const controlPoint = new THREE.Vector3(
    (startPos.x + endPos.x) / 2 + 1,
    (startPos.y + endPos.y) / 2 + 0.5,
    (startPos.z + endPos.z) / 2
  );

  const progress = { value: 0 };

  const tl = gsap.timeline({
    onComplete: () => { 
      
      this.isScrolling = false;
      
      if (this.experience.controls) this.experience.controls.enabled = true;
      
      console.log('✅ Animation terminée');
    }
  });

  //  Animation avec courbe de Bézier
  tl.to(progress, {
    value: 1,
    duration: 2.5,
    ease: 'power2.inOut',
    onUpdate: () => {
      const t = progress.value;
      const mt = 1 - t;
      
      const newPos = new THREE.Vector3(
        mt * mt * startPos.x + 2 * mt * t * controlPoint.x + t * t * endPos.x,
        mt * mt * startPos.y + 2 * mt * t * controlPoint.y + t * t * endPos.y,
        mt * mt * startPos.z + 2 * mt * t * controlPoint.z + t * t * endPos.z
      );
      
      const lookTarget = new THREE.Vector3(
        startLookAt.x + (endLookAt.x - startLookAt.x) * t,
        startLookAt.y + (endLookAt.y - startLookAt.y) * t,
        startLookAt.z + (endLookAt.z - startLookAt.z) * t
      );
      
      this.camera.position.copy(newPos);
      this.camera.lookAt(lookTarget);
      
      if (this.experience.controls) {
        this.experience.controls.target.copy(lookTarget);
      }
    },
    onComplete: () => {
      this.camera.position.set(5, 3.5, 5.5);
      this.camera.lookAt(this.initialCameraLookAt);
      
      if (this.experience.controls) {
        this.experience.controls.target.copy(this.initialCameraLookAt);
        this.experience.controls.update();
      }
    }
  }, 0);

  //  Réduction du coloredPlane
  tl.to(this.room.coloredPlane.scale, {
    x: 0, y: 0, z: 0,
    duration: 0.8,
    ease: 'power2.inOut'
  }, 0.5);

  //  Réafficher l'interface
  tl.to([this.introSection, this.portfolioText], {
    opacity: 1,
    duration: 0.5
  }, 1);

  if (this.controlsContainer) {
    tl.to(this.controlsContainer, {
      opacity: 1,
      duration: 0.5,
      pointerEvents: 'auto'
    }, 1);
  }
}
}