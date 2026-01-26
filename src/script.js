import * as THREE from "three";
import GUI from "lil-gui";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

// Camera
camera.position.z = 5;

// initial cube settings
const params = {
  width: 1,
  height: 2,
  depth: 3,
  color: "#ff0000",
  rotationY: 0,
  rotationX: 0,
  rotationZ: 0,
};

// material + geometry + mesh
let geometry = new THREE.BoxGeometry(params.width, params.height, params.depth);
let material = new THREE.MeshBasicMaterial({ color: params.color });
let mesh = new THREE.Mesh(geometry, material);

scene.add(mesh);

// WebGL Renderer
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// OrbitControls
const controls = new OrbitControls(camera, canvas);

// lil-gui setup
const gui = new GUI();

// size folder
const sizeFolder = gui.addFolder("Cube Size");

sizeFolder.add(params, "width", 0, 10).onChange(updateGeometry);
sizeFolder.add(params, "height", 0, 10).onChange(updateGeometry);
sizeFolder.add(params, "depth", 0, 10).onChange(updateGeometry);
sizeFolder.add(params, "rotationY", -Math.PI, Math.PI).onChange((value) => {
  mesh.rotation.y = value;
});
sizeFolder.add(params, "rotationX", -Math.PI, Math.PI).onChange((value) => {
  mesh.rotation.x = value;
});
sizeFolder.add(params, "rotationZ", -Math.PI, Math.PI).onChange((value) => {
  mesh.rotation.z = value;
});

// color controller
gui.addColor(params, "color").onChange((value) => {
  mesh.material.color.set(value);
});

// function to rebuild geometry after size change
function updateGeometry() {
  mesh.geometry.dispose(); // clean old geometry
  mesh.geometry = new THREE.BoxGeometry(
    params.width,
    params.height,
    params.depth,
  );
}

// responsiveness
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// animate
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();
