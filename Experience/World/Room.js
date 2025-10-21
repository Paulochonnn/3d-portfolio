import * as THREE from 'three';
import Experience from '../Experience.js';
import gsap from 'gsap'; 
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import PreloaderAnimations from '../Utils/PreloaderAnimations.js';

export default class Room {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.assets = this.experience.assets;
    this.mirrorObject = null;
    this.cubeRenderTarget = null;
    this.cubeCamera = null;
    this.clock = new THREE.Clock();
    console.log('ROOM : Constructor appelé');
    console.log('ROOM : Assets disponible :', this.assets);
    console.log('ROOM: Preloader disponible :', this.assets.preloader);

    if (this.assets.items.room) {
      console.log('Assets déjà chargés, chargement immédiat');
      this.setModel();
      //this.setupMirror();

      setTimeout(() => {
      console.log('🎬 Lancement animation intro');
      this.startIntroAnimation();
      }, 100);
    } else {
      console.log('Assets pas encore chargés, attente...');
      this.assets.on('ready', () => {
        console.log('Event ready reçu');
        this.setModel();
        this.setupMirror();
        setTimeout(() => {
          console.log('🎬 Lancement animation intro');
          this.startIntroAnimation();
        }, 100);
      });
    }
  }

 setModel() {
  console.log('setModel appelé');

  if (!this.assets.items.room) {
    console.error('Pas de room dans les assets');
    return;
  }

  this.actualRoom = this.assets.items.room;


  // Calcul des dimensions de la scène
  const box = new THREE.Box3().setFromObject(this.actualRoom);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  this.actualRoom.position.set(0, 0, 0);

  // Configuration des ombres et lumières du modèle
  this.setupModelProperties();

  // Configuration des écrans
  this.setupScreens();

  // Configuration des lumières de la scène
  this.setupLights();

  // Ajout de la scène
  this.scene.add(this.actualRoom);


  
  //Commencer Petit
  this.actualRoom.scale.set(0.5,0.5,0.5)
  console.log('Piece ajoutée en petit ')

    const tempWalls = this.actualRoom.getObjectByName('TempWalls');
  if (tempWalls) {
    tempWalls.visible = false;
    console.log('✅ TempWalls caché');
  } else {
    console.log('❌ TempWalls non trouvé');
  }
  this.setupMirror();

  this.setupAnimations()


  // Élever la pièce pour l'effet de survol
  this.actualRoom.position.y = 0.2;

  this.setupAccentLights();
  // Créer le plan d'ombre
  this.createShadowPlane();

  // Créer le plan coloré pour les transitions
  this.createColoredPlane();

  // Trouver les panneaux cliquables
  this.findClickablePanels();
  this.setupScreenInteraction();

  // Configuration de la caméra
  this.setupCamera(center);

  // Forcer le mode jour au chargement
  this.setDayLights();
  console.log('✅ Mode jour activé au chargement');

  // ✅ Sphère rouge sur screen1
const screen1 = this.actualRoom.getObjectByName('screen1');
if (screen1) {
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 16, 16),
    new THREE.MeshBasicMaterial({ 
      color: 0xff0000,
      transparent: true,
      opacity: 0
    })
  );
  
  sphere.position.copy(screen1.position);
  screen1.parent.add(sphere);
  this.screenSphere = sphere;
  
  //  Cacher complètement la sphère ET tous ses enfants (axes + flèches)
  this.screenSphere.visible = false;
  
  console.log(' Sphère invisible créée sur screen1');
  console.log(' Position locale screen1:', screen1.position);
  
  //  AXES HELPER (sera invisible car parent est invisible)
  const screenAxes = new THREE.AxesHelper(0.5);
  this.screenSphere.add(screenAxes);
  
  //  ARROW HELPERS (seront invisibles aussi)
  const directions = [
    { dir: new THREE.Vector3(1, 0, 0), color: 0xff0000, name: '+X' },
    { dir: new THREE.Vector3(-1, 0, 0), color: 0xff6666, name: '-X' },
    { dir: new THREE.Vector3(0, 1, 0), color: 0x00ff00, name: '+Y' },
    { dir: new THREE.Vector3(0, -1, 0), color: 0x66ff66, name: '-Y' },
    { dir: new THREE.Vector3(0, 0, 1), color: 0x0000ff, name: '+Z' },
    { dir: new THREE.Vector3(0, 0, -1), color: 0x6666ff, name: '-Z' }
  ];
  
  directions.forEach(({ dir, color, name }) => {
    const arrow = new THREE.ArrowHelper(
      dir,
      new THREE.Vector3(0, 0, 0),
      0.3,
      color,
      0.1,
      0.05
    );
    this.screenSphere.add(arrow);
  });
   
}
  
} 

  setupModelProperties() {
    this.actualRoom.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
            
      
      if (child.name === 'Totoro') {
        const oldMaterial = child.material;
        
        
        child.material = new THREE.MeshStandardMaterial({
          map: oldMaterial.map,
          emissive: 0xffffff,
          emissiveMap: oldMaterial.map,
          emissiveIntensity: 0.3,
          roughness: 1,
          metalness: 0
        });
        console.log(' Totoro converti en MeshStandardMaterial');
      }
    }

      if (child.isLight) {
        if (child.name === 'Point' || child.name === 'Point001') {
          child.visible = true;
          child.intensity = child.intensity * 0.003;
          child.decay = 2;
        } else {
          child.visible = false;
        }
      }
    });
  }

  setupScreens() {
    this.setupScreen1();
    this.setupScreen2();
    this.setupScreen3();
  }

  setupScreen1() {
    const screen1 = this.actualRoom.getObjectByName('screen1');
    if (screen1) {
      const texture1 = new THREE.TextureLoader().load('images/social-media.png');
      texture1.flipY = false;
      texture1.center.set(0.5, 0.5);
      texture1.rotation = -Math.PI / 2;
      texture1.colorSpace = THREE.SRGBColorSpace;
      
      screen1.material = new THREE.MeshBasicMaterial({
        map: texture1,
        toneMapped: false,
        side: THREE.DoubleSide,
        emissive: 0xffffff,
        emissiveIntensity: 0.5,
      });
      console.log('Image appliquée sur screen1');
    } else {
      console.warn('Aucun objet nommé "screen1" trouvé');
    }
  }

  setupScreen2() {
    const screen2 = this.actualRoom.getObjectByName('screen2');
    if (screen2) {
      const texture2 = new THREE.TextureLoader().load('images/image2.jpg');
      texture2.flipY = false;
      texture2.center.set(0.5, 0.5);
      texture2.rotation = Math.PI;
      texture2.colorSpace = THREE.SRGBColorSpace;
      
      screen2.material = new THREE.MeshBasicMaterial({
        map: texture2,
        toneMapped: false,
        side: THREE.DoubleSide,
        emissive: 0xffffff,
        emissiveIntensity: 0.5,
      });
      console.log('Image appliquée sur screen2');
    } else {
      console.warn('Aucun objet nommé "screen2" trouvé');
    }
  }

  setupScreen3() {
    const screen3 = this.actualRoom.getObjectByName('screen3');
    if (screen3) {
      console.log('Objet écran trouvé :', screen3.name);

      const video = document.createElement('video');
      video.src = 'videos/spirited.mp4';
      video.crossOrigin = 'anonymous';
      video.loop = true;
      video.muted = true;
      video.volume = 0.5;
      video.playsInline = true;
      video.autoplay = true;
      video.load();

      video.play().catch((error) => {
        console.warn('Autoplay bloqué, attente interaction utilisateur:', error);
        
        const startVideo = () => {
          video.play();
          document.removeEventListener('click', startVideo);
          console.log('Vidéo démarrée après interaction utilisateur');
        };
        document.addEventListener('click', startVideo);
      });

      const videoTexture = new THREE.VideoTexture(video);
      videoTexture.encoding = THREE.sRGBEncoding;
      videoTexture.flipY = true;
      videoTexture.center.set(0.5, 0.5);
      videoTexture.rotation = Math.PI / 2;
      videoTexture.colorSpace = THREE.SRGBColorSpace;

      screen3.material = new THREE.MeshBasicMaterial({
        map: videoTexture,
        toneMapped: false,
        emissive: 0xffffff,
        emissiveIntensity: 0.5,
      });

      this.videoElement = video;
      console.log('Vidéo appliquée sur screen3');
    } else {
      console.warn('Aucun objet nommé "screen3" trouvé dans la scène');
    }
  }
setupLights() {
  //  Soleil fixe (ne bouge PAS avec la room)
  this.sunLight = new THREE.DirectionalLight(0xffb366, 1.8);
  this.sunLight.position.set(4, 3, 2);
  this.sunLight.castShadow = true;
  this.sunLight.shadow.mapSize.width = 4096;
  this.sunLight.shadow.mapSize.height = 4096;
  this.sunLight.shadow.camera.near = 0.1;
  this.sunLight.shadow.camera.far = 50;
  this.sunLight.shadow.camera.left = -15;
  this.sunLight.shadow.camera.right = 15;
  this.sunLight.shadow.camera.top = 15;
  this.sunLight.shadow.camera.bottom = -15;
  this.sunLight.shadow.bias = -0.0005;
  this.sunLight.shadow.normalBias = 0.02;
  this.scene.add(this.sunLight);

  //  Toutes les autres lumières attachées à actualRoom (bougent avec)
  this.ambientLight = new THREE.AmbientLight(0xfff4e8, 0);
  this.actualRoom.add(this.ambientLight);

  const fillLight = new THREE.DirectionalLight(0xffd9b3, 0.4);
  fillLight.position.set(-5, 3, -5);
  this.actualRoom.add(fillLight);

  const screenLight = new THREE.SpotLight(0x00ddff, 0.6, 5, Math.PI / 2.5, 0.3);
  screenLight.position.set(-0.8, 0.7, 0);
  screenLight.target.position.set(1, 0, 0);
  screenLight.castShadow = false;
  this.actualRoom.add(screenLight);
  this.actualRoom.add(screenLight.target);

  console.log('✅ Lumières configurées - Soleil fixe, reste attaché à actualRoom');
}
setupAccentLights() {
  //  Spot panneaux - attaché à actualRoom
  this.panelSpot = new THREE.SpotLight(0xfff4e8, 0.8, 8, Math.PI / 4, 0.5);
  this.panelSpot.position.set(-0.2, 0.7, 1.2);
  this.panelSpot.target.position.set(-0.8, 1.1, 1.6);
  this.panelSpot.castShadow = false;
  this.actualRoom.add(this.panelSpot);
  this.actualRoom.add(this.panelSpot.target);

  //  Screen back light - attaché à actualRoom
  this.screenBackLight = new THREE.PointLight(0x00ddff, 0.2, 3);
  this.screenBackLight.position.set(-0.7, 0.7, 0.1);
  this.actualRoom.add(this.screenBackLight);

  //  Mirror light - attaché à actualRoom
  this.mirrorLight = new THREE.SpotLight(0xffffff, 1.2, 4, Math.PI / 3, 0.5);
  this.mirrorLight.position.set(-0.1, 2.3, 0.4);
  this.mirrorLight.target.position.set(0.8, 0.7, -0.9);
  this.mirrorLight.castShadow = false;
  this.actualRoom.add(this.mirrorLight);
  this.actualRoom.add(this.mirrorLight.target);

  //  Shelf light - attaché à actualRoom
  this.shelfLight = new THREE.SpotLight(0xffdd99, 1.2, 3, Math.PI / 4, 0.6);
  this.shelfLight.position.set(-0.2, 0.8, -0.1);
  this.shelfLight.target.position.set(-0.2, 0.8, -0.8);
  this.shelfLight.castShadow = false;
  this.actualRoom.add(this.shelfLight);
  this.actualRoom.add(this.shelfLight.target);

  console.log('✅ Lumières d\'accentuation attachées à actualRoom');
}
  createShadowPlane() {
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.ShadowMaterial({
        opacity: 0.3,
        color: 0x000000
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0;
    shadowPlane.receiveShadow = true;
    this.scene.add(shadowPlane);

    console.log('Plan d\'ombre ajouté sous la scène');
  } 
  
  createColoredPlane() {
    const planeGeometry = new THREE.CircleGeometry(0.5, 64);
    
    const planeMaterial = new THREE.MeshBasicMaterial({
      color: 0xA99171,
      side: THREE.DoubleSide,
      transparent: false,
      toneMapped: false
    });
    
    this.coloredPlane = new THREE.Mesh(planeGeometry, planeMaterial);
    this.coloredPlane.rotation.x = -Math.PI / 2;
    this.coloredPlane.position.y = 0.01;
    this.coloredPlane.scale.set(0, 0, 0);
    
    this.scene.add(this.coloredPlane);
    console.log('🎨 Plan coloré créé avec couleur:', planeMaterial.color.getHexString());
  }

  findClickablePanels() {
    this.clickablePanels = [];

    this.actualRoom.traverse((child) => {
      if (child.name && (
        child.name.toLowerCase().includes('panneau') ||
        child.name.toLowerCase().includes('panel')
      )) {
        this.clickablePanels.push(child);
        console.log('🎯 Panneau trouvé:', child.name);
      }
    });

    console.log(`📋 Total de panneaux cliquables: ${this.clickablePanels.length}`);
  }

  setupCamera(center) {
    this.experience.camera.position.set(5, 3.5, 5.5);
    this.experience.camera.lookAt(center);
    this.experience.controls.target.copy(center);
  }

setDayLights() {
  console.log('☀️ Configuration lumières jour');

  this.scene.traverse((child) => {
    if (child.isDirectionalLight && child.position.x === 4) {
      child.intensity = 1.8;
      child.color.setHex(0xffb366);
    }
    if (child.isAmbientLight) {
      child.intensity = 0;
      child.color.setHex(0xfff4e8);
    }
    if (child.isSpotLight) {
      child.intensity = 0.6;
    }
  });

  if (this.panelSpot) {
    this.panelSpot.intensity = 0.8;
    this.panelSpot.color.setHex(0xfff4e8);
  }
  if (this.screenBackLight) {
    this.screenBackLight.intensity = 0.1;
  }
  if (this.mirrorLight) {
    this.mirrorLight.intensity = 0.6;
  }
  if (this.shelfLight) {
    this.shelfLight.intensity = 0.6;
  }
}
setNightLights() {
  console.log('🌙 Configuration lumières nuit');

  this.scene.traverse((child) => {
    if (child.isDirectionalLight && child.position.x === 4) {
      child.intensity = 0.3;
      child.color.setHex(0x6b8cbb);
    }
    if (child.isAmbientLight) {
      child.intensity = 0.6;
      child.color.setHex(0x4a5f7f);
    }
    if (child.isSpotLight) {
      child.intensity = 1.2;
    }
  });

  if (this.panelSpot) {
    this.panelSpot.intensity = 1.5;
    this.panelSpot.color.setHex(0xffddbb);
  }
  if (this.screenBackLight) {
    this.screenBackLight.intensity = 0.3;
  }
  if (this.mirrorLight) {
    this.mirrorLight.intensity = 1.5;
  }
  if (this.shelfLight) {
    this.shelfLight.intensity = 1.5;
  }
}
setupScreenInteraction() {
  console.log(' Setup interaction écran - DÉBUT');
  
  this.socialMediaLinks = [
    {
      name: 'GitHub',
      uvBounds: { 
        xMin: 0.504,
        xMax: 0.537,
        yMin: 0.440,
        yMax: 0.562
      },
      url: 'https://github.com/Paulochonnn'
    },
    {
      name: 'Frontend Mentor',
      uvBounds: { 
        xMin: 0.555,
        xMax: 0.592,
        yMin: 0.440,
        yMax: 0.563
      },
      url: 'https://www.frontendmentor.io/profile/Paulochonnn'
    },
    {
      name: 'LinkedIn',
      uvBounds: { 
        xMin: 0.606,
        xMax: 0.642,
        yMin: 0.439,
        yMax: 0.564
      },
      url: 'https://www.linkedin.com/in/paul-gilles-349b46223/'
    },
    {
      name: 'Contact',
      uvBounds: { 
        xMin: 0.658,
        xMax: 0.694,
        yMin: 0.439,
        yMax: 0.563
      },
      url: 'mailto:paul.gilpro@gmail.com'
    }
  ];

  this.isInteractionEnabled = false;

  this.clickHandler = (event) => {
    if (!this.isInteractionEnabled) return;
    
    const screen1 = this.actualRoom.getObjectByName('screen1');
    if (!screen1) return;

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, this.experience.camera);
    const intersects = raycaster.intersectObject(screen1);
    
    if (intersects.length > 0 && intersects[0].uv) {
      const uv = intersects[0].uv;
      console.log('📍 Clic UV - X:', uv.x.toFixed(3), 'Y:', uv.y.toFixed(3));
      
      this.socialMediaLinks.forEach(link => {
        const inZone = uv.x >= link.uvBounds.xMin && 
                       uv.x <= link.uvBounds.xMax && 
                       uv.y >= link.uvBounds.yMin && 
                       uv.y <= link.uvBounds.yMax;
        
        if (inZone) {
          console.log('✅ Zone cliquée:', link.name);
          window.open(link.url, '_blank');
        }
      });
    }
  };

this.mouseMoveHandler = (event) => {
  if (!this.isInteractionEnabled) return;
  
  const screen1 = this.actualRoom.getObjectByName('screen1');
  if (!screen1) return;
  
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  
  raycaster.setFromCamera(mouse, this.experience.camera);
  const intersects = raycaster.intersectObject(screen1);
  
  if (intersects.length > 0 && intersects[0].uv) {
    const uv = intersects[0].uv;
    
    let isOverLink = false;
    
    this.socialMediaLinks.forEach(link => {
      const inZone = uv.x >= link.uvBounds.xMin && 
                     uv.x <= link.uvBounds.xMax && 
                     uv.y >= link.uvBounds.yMin && 
                     uv.y <= link.uvBounds.yMax;
      if (inZone) isOverLink = true;
    });
    
    // ✅ Appliquer sur body ET canvas
    const cursor = isOverLink ? 'pointer' : 'default';
    document.body.style.cursor = cursor;
    
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.style.cursor = cursor;
    }
  } else {
    document.body.style.cursor = 'default';
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.style.cursor = 'default';
    }
  }
};

  window.addEventListener('click', this.clickHandler);
  window.addEventListener('mousemove', this.mouseMoveHandler);
  
  console.log('✅ Interaction setup terminée');
}

enableInteraction() {
  this.isInteractionEnabled = true;
  console.log('✅ Interaction ACTIVÉE');
}

disableInteraction() {
  this.isInteractionEnabled = false;
  document.body.style.cursor = 'default';
  console.log('❌ Interaction DÉSACTIVÉE');
}
setupMirror() {
    console.log('🪞 Configuration miroir avec Reflector...');
    
    const oldMirror = this.actualRoom.getObjectByName('StandingMirror');
    
    if (!oldMirror) {
        console.error('❌ StandingMirror non trouvé');
        return;
    }
    
    console.log('📦 Structure du miroir:');
    console.log('   Parent actuel:', oldMirror.parent?.name);
    
    // ✅ IMPORTANT : Sauvegarder le parent AVANT tout
    const mirrorParent = oldMirror.parent;
    
    const box = new THREE.Box3().setFromObject(oldMirror);
    const size = new THREE.Vector3();
    box.getSize(size);
    
    const mirrorGeometry = new THREE.PlaneGeometry(size.x, size.y);
    
    this.reflectorMirror = new Reflector(mirrorGeometry, {
        clipBias: 0.001,
        textureWidth: 2048,
        textureHeight: 2048,
        color: 0xffffff,
        multisample: 4
    });
    
    // ✅ Copier position/rotation/scale EN COORDONNÉES LOCALES
    this.reflectorMirror.position.copy(oldMirror.position);
    this.reflectorMirror.rotation.copy(oldMirror.rotation);
    this.reflectorMirror.scale.copy(oldMirror.scale);
    
    // ✅ Ajouter au MÊME parent que le miroir original
    if (mirrorParent) {
        mirrorParent.add(this.reflectorMirror);
        console.log('✅ Reflector ajouté au même parent que StandingMirror:', mirrorParent.name);
    } else {
        this.scene.add(this.reflectorMirror);
        console.log('⚠️ Reflector ajouté à la scène directement');
    }
    
    
    
    
}

setupAnimations() {
  console.log('🎬 Setup des animations...');
  
  //  DEBUG ULTRA DÉTAILLÉ
  console.log('📦 Modèle GLTF complet:', this.assets.items.room);
  console.log('📦 Propriété animations:', this.assets.items.room.animations);
  console.log('📦 Type de animations:', typeof this.assets.items.room.animations);
  console.log('📦 Est un array?', Array.isArray(this.assets.items.room.animations));
  
  if (this.assets.items.room.animations) {
    console.log('📊 Nombre d\'animations:', this.assets.items.room.animations.length);
    
    //  Lister TOUTES les animations une par une
    this.assets.items.room.animations.forEach((anim, index) => {
      console.log(`🎬 Animation [${index}]:`);
      console.log('   - Nom:', anim.name);
      console.log('   - Durée:', anim.duration, 'secondes');
      console.log('   - Tracks:', anim.tracks?.length);
      console.log('   - Objet complet:', anim);
    });
  }
  
  // Vérifier si le modèle a des animations
  if (!this.assets.items.room.animations || this.assets.items.room.animations.length === 0) {
    console.warn('❌ Aucune animation trouvée dans le modèle');
    console.warn('💡 Vérifiez l\'export Blender : Animation doit être coché + Mode "Actions"');
    return;
  }
  
  console.log('📦 Animations disponibles:', this.assets.items.room.animations.map(a => a.name));
  
  // Créer un AnimationMixer
  this.mixer = new THREE.AnimationMixer(this.actualRoom);
  console.log('✅ AnimationMixer créé');
  
  //  Recherche de l'animation "chair" (avec logs détaillés)
  console.log('🔍 Recherche de "chair"...');
  const chairAnimation = THREE.AnimationClip.findByName(this.assets.items.room.animations, 'Chair');
  console.log('   Résultat:', chairAnimation);
  
  if (chairAnimation) {
    this.chairAction = this.mixer.clipAction(chairAnimation);
    this.chairAction.setLoop(THREE.LoopOnce);
    this.chairAction.clampWhenFinished = true;
    
    console.log('✅ Animation "chair" trouvée et configurée');
  } else {
    console.warn('⚠️ Animation "chair" NON TROUVÉE');
    console.warn('💡 Noms disponibles:', this.assets.items.room.animations.map(a => `"${a.name}"`).join(', '));
  }
  
  //  Recherche de l'animation "CatTail" (avec logs détaillés)
  console.log('🔍 Recherche de "CatTail"...');
  const catTailAnimation = THREE.AnimationClip.findByName(this.assets.items.room.animations, 'CatTail');
  console.log('   Résultat:', catTailAnimation);
  
  if (catTailAnimation) {
    this.catTailAction = this.mixer.clipAction(catTailAnimation);
    this.catTailAction.setLoop(THREE.LoopOnce);
    this.catTailAction.clampWhenFinished = true;

    this.catTailAction.timeScale = 0.7;
    console.log('✅ Animation "CatTail" trouvée et configurée');
  } else {
    console.warn('⚠️ Animation "CatTail" NON TROUVÉE');
    console.warn('💡 Noms disponibles:', this.assets.items.room.animations.map(a => `"${a.name}"`).join(', '));
  }
  
  console.log('✅ Setup animations terminé');
}
startCatTailCycle() {
  if (!this.catTailAction) {
    console.warn('⚠️ Impossible de démarrer le cycle : catTailAction non définie');
    return;
  }
  
  // Fonction pour jouer l'animation
  const playCatTail = () => {
    this.catTailAction.reset();
    this.catTailAction.play();
    console.log('🐱 Animation queue du chat lancée');
  };
  
  // Jouer immédiatement la première fois
  playCatTail();
  
  // ✅ Répéter toutes les 3 secondes
  this.catTailInterval = setInterval(() => {
    playCatTail();
  }, 3000); 
  
  console.log('✅ Cycle de la queue du chat démarré (toutes les 3s)');
}

startIntroAnimation() {
  console.log('🎬 ROOM: startIntroAnimation APPELÉE');
  console.log('   actualRoom scale actuel:', this.actualRoom.scale);
  
  
  setTimeout(() => {
    if (this.chairAction) {
      this.chairAction.reset();
      this.chairAction.play();
      console.log('🪑 Animation chaise lancée');
    }
  }, 800); //  La chaise démarre 0.8s après le début du scaling 
  
  // Animation de croissance de la pièce
  gsap.to(this.actualRoom.scale, {
    x: 1,
    y: 1,
    z: 1,
    duration: 1.5, // ← L'animation dure 1.5s
    ease: 'back.out(1.2)',
    onStart: () => {
      console.log('▶️ Début animation croissance');
    },
    onUpdate: () => {
      console.log('📊 Scale en cours:', this.actualRoom.scale.x.toFixed(2));
    },
    onComplete: () => {
      console.log('✅ ROOM: Animation croissance TERMINÉE');
      console.log('   Scale final:', this.actualRoom.scale);
      
      
      
      // Démarrer le cycle d'animation du chat
      this.startCatTailCycle();
      
      // Activer les contrôles
      if (this.experience.controls) {
        this.experience.controls.enabled = true;
      }
    }
  });
}
update() {
  
  if (this.mixer) {
    const delta = this.clock.getDelta(); 
    this.mixer.update(delta);
  }
}
}



