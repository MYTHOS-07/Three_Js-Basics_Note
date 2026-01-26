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

// sphere
const geometry = new THREE.BoxGeometry(1, 2, 3);
const Material = new THREE.MeshBasicMaterial({ color: "red" });
const mesh = new THREE.Mesh(geometry, Material);

mesh.lookAt(new THREE.Vector3(-1, 1, 0));

scene.add(mesh);

// rendering model
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

// set pixel ratio
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// clock for setting equal frames
let clock = new THREE.Clock();

// OrbitControls
const controls = new OrbitControls(camera, canvas);

// controls.enableDamping = true;

// controls.minDistance = 3;
// controls.maxDistance = 10;

// controls.minZoom = 2;
// controls.maxZoom = 10;

// controls.minPolarAngle = Math.PI / 4; // Vertical limitation at rotation
// controls.maxPolarAngle = Math.PI / 1.25; // Vertical limitation at rotation

// controls.maxAzimuthAngle = -Math.PI / 4; // Horizontal limitation at rotation
// controls.minAzimuthAngle = Math.PI / 4; // Horizontal limitation at rotation

// controls.enableRotate = true;
// controls.enableZoom = true;
// controls.dampingFactor = 0.01;

// responsiveness
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.updateProjectionMatrix();
});

function animate() {
  window.requestAnimationFrame(animate);
  // mesh.rotation.y = clock.getElapsedTime();

  controls.update();
  renderer.render(scene, camera);
}

animate();
