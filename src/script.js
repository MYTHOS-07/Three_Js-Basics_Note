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
controls.update();

const mouse = { x: 0, y: 0 };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX / window.innerWidth;
  mouse.y = e.clientY / window.innerHeight;
});

// responsiveness
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.updateProjectionMatrix();
});

function animate() {
  window.requestAnimationFrame(animate);
  // mesh.rotation.y = clock.getElapsedTime();
  mesh.lookAt(new THREE.Vector3(mouse.x - 0.5, -mouse.y + 0.5, 1));

  controls.update();
  renderer.render(scene, camera);
}

animate();
