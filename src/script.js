import * as THREE from "three";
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

// // light

// ambient light
// const ambientLight = new THREE.AmbientLight();
// scene.add(ambientLight);

// const light = new THREE.DirectionalLight("white", 1);
// light.position.set(1, 1, 0);
// scene.add(light);

// const helper = new THREE.DirectionalLightHelper(light, 1);
// scene.add(helper);

// const light = new THREE.PointLight("white", 3, 100);
// light.position.set(3, 2, 1);
// scene.add(light);

// const helper = new THREE.PointLightHelper(light, 1);
// scene.add(helper);

const light = new THREE.SpotLight("white", 10);
light.position.set(1, 2, 1);
scene.add(light);

const helper = new THREE.SpotLightHelper(light);
scene.add(helper);

// Box
const geometry = new THREE.BoxGeometry(1, 2, 3);
let material = new THREE.MeshPhysicalMaterial({ color: "red" });
let mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// WebGL Renderer
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// OrbitControls
const controls = new OrbitControls(camera, canvas);

// responsiveness
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

let clock = new THREE.Clock(true);

// animate
function animate() {
  requestAnimationFrame(animate);
  mesh.rotation.y = clock.getElapsedTime() * 2;
  controls.update();
  renderer.render(scene, camera);
}

animate();
