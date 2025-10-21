import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import Assets from './Utils/Assets.js';
import World from './World/World.js';

export default class Experience {
  static instance;

  constructor(canvas) {
    if (Experience.instance) {
      return Experience.instance;
    }
    Experience.instance = this;

    this.canvas = canvas;
    this.sizes = {
      width: window.innerWidth,
      height: window.innerHeight
    };

    this.setScene();
    this.setCamera();
    this.setRenderer();
    this.setControls();
    this.setAssets();
    this.setWorld();
    this.setResize();
    this.update();
    
  }

  setScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xe8d4af);
  }

  setCamera() {
    this.camera = new THREE.PerspectiveCamera(
      35,
      this.sizes.width / this.sizes.height,
      0.1,
      1000
    );
    this.camera.position.set(6, 4, 8);
    this.scene.add(this.camera);
  }

  setRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true
    });
    this.renderer.setSize(this.sizes.width, this.sizes.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.8;
    this.renderer.physicallyCorrectLights = true;
  }

  setControls() {
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 0;
    this.controls.maxDistance = 15;
    this.controls.enablePan = false;
    this.controls.enableRotate = false;
    this.controls.enableZoom = false;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05;
    this.controls.target.set(0, 1, 0);
    this.controls.enabled = false;
  }

  setAssets() {
    this.assets = new Assets();
    this.assets.setExperience(this);
  }

  setWorld() {
    this.world = new World();
  }

  setResize() {
    window.addEventListener('resize', () => {
      this.sizes.width = window.innerWidth;
      this.sizes.height = window.innerHeight;
      this.camera.aspect = this.sizes.width / this.sizes.height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.sizes.width, this.sizes.height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
  }

  update() {
    if (this.controls) {
      this.controls.update();
    }
    if (this.world) {
      this.world.update();
    }
    if (this.world && this.world.room) {
    this.world.room.update();
  }
    this.renderer.render(this.scene, this.camera);
    window.requestAnimationFrame(() => this.update());
  }
}