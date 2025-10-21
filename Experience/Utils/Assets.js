import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import EventEmitter from './EventEmitter.js';
import Preloader from './Preloader.js';

export default class Assets extends EventEmitter {
  constructor() {
    super();
    
    console.log('📦 ASSETS: Constructor appelé');
    
    this.items = {};
    this.queue = 0;
    this.loaded = 0;
    this.experience = null;
    
    console.log('📦 ASSETS: Création du preloader...');
    this.preloader = new Preloader();
    console.log('📦 ASSETS: Preloader créé:', this.preloader);
    
    this.setLoaders();
    this.startLoading();
  }

  setLoaders() {
    console.log('📦 ASSETS: Configuration des loaders...');
    
    this.loadingManager = new THREE.LoadingManager(
      // onLoad
      () => {
        console.log('✅ ASSETS: LoadingManager → TOUT est chargé !');
        this.preloader.updateProgress(1);
        
        setTimeout(() => {
          console.log('📦 ASSETS: Appel de preloader.complete()...');
          
          this.preloader.complete().then(() => {
            console.log('📦 ASSETS: Preloader terminé, trigger "ready"');
            this.trigger('ready');
          });
        }, 500);
      },
      
      // onProgress
      (url, loaded, total) => {
        const progress = loaded / total;
        this.preloader.updateProgress(progress);
        const percent = Math.floor(progress * 100);
        console.log(`📊 ASSETS: Progression → ${percent}% (${loaded}/${total})`);
      },
      
      // onError
      (url) => {
        console.error('❌ ASSETS: Erreur de chargement:', url);
      }
    );

    this.loaders = {};
    this.loaders.gltfLoader = new GLTFLoader(this.loadingManager);
    
    this.loaders.dracoLoader = new DRACOLoader();
    this.loaders.dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
    this.loaders.gltfLoader.setDRACOLoader(this.loaders.dracoLoader);
    
    console.log('✅ ASSETS: Loaders configurés avec LoadingManager');
  }

  setExperience(experience) {
    this.experience = experience;
    console.log('✅ ASSETS: Experience enregistrée');
  }

  startLoading() {
    this.queue = 1;
    
    console.log('📦 ASSETS: Début du chargement du modèle 3D...');
    
    this.loaders.gltfLoader.load(
      '/models/FinalRoom.glb?v=2',
      (file) => {
        console.log('✅ ASSETS: Modèle GLTF chargé avec succès !');
        
        
        console.log('🔍 DIAGNOSTIC ASSETS:');
        console.log('   - Fichier chargé:', file);
        console.log('   - Scene:', file.scene);
        console.log('   - Animations dans file:', file.animations);
        console.log('   - Nombre d\'animations dans file:', file.animations?.length);
        
        if (file.animations && file.animations.length > 0) {
          console.log('📦 ANIMATIONS TROUVÉES dans Assets.js:');
          file.animations.forEach((anim, i) => {
            console.log(`   [${i}] ${anim.name} - ${anim.duration}s`);
          });
        } else {
          console.error('❌ AUCUNE animation dans le fichier chargé !');
        }
        
        this.items.room = file.scene;
        
        this.items.room.animations = file.animations;
        
        this.loaded++;
        console.log('📦 ASSETS: Items chargés:', this.loaded, '/', this.queue);
      },
      undefined,
      (error) => {
        console.error('❌ ASSETS: Erreur de chargement du modèle:', error);
      }
    );
  }
}