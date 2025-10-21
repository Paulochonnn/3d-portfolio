# 3D Interactive Portfolio

An immersive 3D portfolio experience showcasing my journey as a front-end developer through an interactive virtual workspace.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

This was my first major web development project, serving as both a portfolio and a deep dive into 3D web technologies. The main challenges included:

- Learning Blender from scratch (modeling, lighting, materials, animation)
- Mastering Three.js fundamentals (scene, camera, renderer, lights)
- Implementing smooth camera movements and transitions with GSAP
- Creating interactive clickable panels that trigger scene animations
- Integrating functional screens within the 3D environment
- Optimizing and compressing 3D models for web performance
- Building a responsive 3D experience with day/night mode and sound toggle
- Debugging complex interactions with OrbitControls

Users should be able to:

- Explore an interactive 3D workspace environment
- Click on panels to navigate between different sections (About, Work, Contact)
- Interact with an integrated screen display
- Toggle between day and night modes
- Control ambient sound
- Experience smooth camera movements and transitions
- View the optimal layout on different screen sizes

### Screenshot

![3D Interactive Portfolio - Day Mode](./screenshot-day.png)
*Interactive 3D workspace with clickable navigation panels*

![3D Interactive Portfolio - About Section](./screenshot-about.png)
*Smooth camera transition to About Me section*

### Links

- Solution URL: [GitHub Repository](https://github.com/Paulochonnn/3d-portfolio)
- Live Site URL: [Netlify Deployment](https://paulochonnn-3d-portfolio.netlify.app)

## My process

### Built with

- **3D Modeling & Animation:**
  - Blender - 3D modeling, lighting setup, materials, and animations
  
- **Web Technologies:**
  - Semantic HTML5 markup
  - CSS custom properties
  - Vanilla JavaScript
  - Vite - Build tool and dev server
  
- **3D Web Rendering:**
  - Three.js r128 - Core 3D rendering engine
  - GLTFLoader - 3D model loading
  - OrbitControls - Camera interaction
  
- **Animation:**
  - GSAP (GreenSock Animation Platform) - Smooth transitions and camera movements
  
- **Design:**
  - Custom font integration

### What I learned

This project was a complete learning journey starting from zero knowledge in both Blender and Three.js. It took nearly **2 weeks of intensive work** and taught me invaluable lessons about 3D web development.

#### Blender Fundamentals

Learning 3D modeling from scratch was challenging but rewarding:

```
Key Blender Skills Acquired:
- Basic modeling techniques and mesh editing
- UV unwrapping and texture mapping
- Material creation and PBR workflow
- Lighting setup (three-point lighting, ambient light)
- Basic animation and keyframe management
- Exporting optimized models for web (.glb format)
```

#### Three.js Core Concepts

Starting from zero, I learned the entire Three.js ecosystem:

**Scene Setup:**
```javascript
// Creating the foundation of a Three.js scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth / window.innerHeight, 
  0.1, 
  1000
);
const renderer = new THREE.WebGLRenderer({ 
  antialias: true,
  alpha: true 
});
```

**Loading and Positioning 3D Models:**
```javascript
const loader = new GLTFLoader();
loader.load('./models/workspace.glb', (gltf) => {
  const model = gltf.scene;
  
  // Center and scale the model
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  
  model.position.sub(center);
  scene.add(model);
});
```

**Lighting System:**
```javascript
// Ambient light for base illumination
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Directional light for shadows and depth
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);
```

#### GSAP Animations

Implementing smooth camera movements and scene transitions:

```javascript
// Smooth camera animation to panel
gsap.to(camera.position, {
  x: targetPosition.x,
  y: targetPosition.y,
  z: targetPosition.z,
  duration: 1.5,
  ease: "power2.inOut",
  onUpdate: () => {
    camera.lookAt(scene.position);
  }
});
```

#### Interactive Elements

Creating clickable panels in 3D space:

```javascript
// Raycasting for 3D object interaction
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onMouseClick(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(clickableObjects);
  
  if (intersects.length > 0) {
    handlePanelClick(intersects[0].object);
  }
}
```

#### Major Challenges Overcome

**1. Camera Management:**
The biggest struggle was managing camera movements while using OrbitControls. I spent considerable time debugging conflicts between manual camera animations and OrbitControls' automatic behavior.

**2. Lighting in Three.js:**
Achieving the right balance of ambient and directional lighting to make the scene look natural took extensive experimentation. The day/night mode required careful adjustment of light intensities and colors.

**3. Model Optimization:**
My initial Blender export was too heavy for web use. I learned to:
- Reduce polygon count while maintaining quality
- Compress textures appropriately
- Use efficient .glb format
- Implement texture atlasing

**4. Integrated Screens:**
Creating functional screens within the 3D environment required understanding UV mapping and texture replacement in Three.js.

**5. Helper Tools:**
I extensively used Three.js helpers during development:
```javascript
// Helpers used during development
const axesHelper = new THREE.AxesHelper(5);
const gridHelper = new THREE.GridHelper(10, 10);
const cameraHelper = new THREE.CameraHelper(camera);
const lightHelper = new THREE.DirectionalLightHelper(directionalLight);
```

#### Performance Optimization

```javascript
// Optimized render loop
function animate() {
  requestAnimationFrame(animate);
  
  // Only render when needed
  if (needsUpdate) {
    renderer.render(scene, camera);
    needsUpdate = false;
  }
}

// Trigger renders on interaction
controls.addEventListener('change', () => {
  needsUpdate = true;
});
```

### Continued development

This project is my starting point as a developer. Areas I want to continue exploring:

**Blender Skills:**
- Advanced modeling techniques
- Complex animation systems
- Particle effects and simulations
- More sophisticated material creation

**Three.js Mastery:**
- Implementing shadows and post-processing effects
- Creating more complex interactions
- Level of Detail (LOD) systems for better performance
- Custom shaders and materials
- Physics integration with Cannon.js or Ammo.js

**Animation:**
- More advanced GSAP techniques
- Timeline-based animations
- Scroll-triggered 3D animations

**Performance:**
- Progressive loading strategies
- Adaptive quality based on device capabilities
- Better mobile optimization

**Features:**
- Multiple room environments
- Day/night cycle automation
- More interactive elements
- Easter eggs and hidden interactions

### Useful resources

These resources were crucial for completing this project:

**Blender Learning:**
- [Apprendre Blender -Tutorial](https://www.youtube.com/watch?v=BEA5PdlwESM) - Perfect introduction to Blender
- [Blender Documentation](https://docs.blender.org/) - Official reference
- [Andrew Woan - Create a Room Portfolio](https://www.youtube.com/watch?v=rxTb9ys834w) - Excellent starting point

**Three.js:**
- [Three.js Documentation](https://threejs.org/docs/) - Essential reference
- [Three.js Tuto](https://www.youtube.com/watch?v=vhK6o26OV4Q) - Comprehensive course by Codeur de Nuit 
- [Three.js Examples](https://threejs.org/examples/) - Great source of inspiration

**GSAP:**
- [GSAP Documentation](https://greensock.com/docs/) - Official docs with great examples
- [GSAP Getting Started](https://greensock.com/get-started/) - Perfect starting point

**Optimization:**
- [Draco 3D Compression](https://google.github.io/draco/) 


## Author

- Frontend Mentor - [@Paulochonnn](https://www.frontendmentor.io/profile/Paulochonnn)
- GitHub - [@Paulochonnn](https://github.com/Paulochonnn)

---

**Project Timeline:** ~2 weeks of intensive development  
**Starting Point:** Zero knowledge of Blender and Three.js  
**Result:** A fully functional 3D interactive portfolio and a solid foundation for future 3D web projects

This project represents my first step into the world of web development and 3D interactive experiences. Every challenge overcome has been a valuable learning opportunity! 🚀