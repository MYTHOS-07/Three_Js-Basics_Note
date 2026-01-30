
// 1. IMPORTS
// We import everything we need from three.js and helpers.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';


// pistol url
import pistolUrl from '../pistol.glb?url';

// 2. BASIC SETUP: CANVAS, SCENE, CAMERA, RENDERER
// Grab the <canvas> element from index.html
const canvas = document.querySelector('canvas');

// Create a new scene (this is like a 3D world container)
const scene = new THREE.Scene();

// Create a camera so we can see the scene
const camera = new THREE.PerspectiveCamera(
  75,                                     // field of view
  window.innerWidth / window.innerHeight, // aspect ratio
  0.1,                                    // near clipping plane
  1000                                     // far clipping plane
);
camera.position.set(0, 1, 4); // move the camera back a bit
scene.add(camera);

// Create the renderer that draws the scene onto the canvas
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true, // smoother edges
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;


// 3. ORBIT CONTROLS (MOUSE TO ROTATE AROUND)
// OrbitControls let us rotate, pan and zoom the camera with the mouse
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // make movement smooth
controls.dampingFactor = 0.05;
controls.target.set(0, 1, 0); // look slightly above the origin


// 4. BASIC LIGHTING + HDRI ENVIRONMENT
// A simple ambient light so the model is never completely dark
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

// A directional light that acts like the sun
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
scene.add(dirLight);

// Optional: load an HDRI from the web to get realistic reflections.
// You can change this URL to any other HDRI you like.
const rgbeLoader = new RGBELoader();
rgbeLoader.load(
  'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/belfast_farmhouse_4k.hdr',
  (texture) => {
    // Tell three.js this is an environment map
    texture.mapping = THREE.EquirectangularReflectionMapping;

    // This makes materials reflect the HDRI
    scene.environment = texture;

    // This shows the HDRI as the background. Remove this line
    // if you want a solid color background instead.
    // scene.background = texture;
  },
  undefined,
  (error) => {
    console.error('Failed to load HDRI:', error);
  }
);


// 5. LOAD THE 3D MODEL (GLTF / GLB)
const gltfLoader = new GLTFLoader();

gltfLoader.load(
  pistolUrl,
  (gltf) => {
    const model = gltf.scene;

    // Place the model at the center of the scene
    model.position.set(1, 1, 1);
    model.rotation.y = Math.PI / 2;

    // Optional: make the model a bit bigger/smaller
    model.scale.set(7, 7, 7);

    // Add the model to the scene so we can see it
    scene.add(model);
  },
  undefined,
  (error) => {
    console.error('Failed to load model:', error);
  }
);


// 6. HANDLE WINDOW RESIZE
window.addEventListener('resize', () => {
  // Update camera
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});


// 7. ANIMATION LOOP (RENDER EVERY FRAME)
function animate() {
  // Update controls for smooth movement
  controls.update();

  // Render the scene from the point of view of the camera
  renderer.render(scene, camera);

  // Ask the browser to call animate() again on the next frame
  requestAnimationFrame(animate);
}

// Start the loop
animate();