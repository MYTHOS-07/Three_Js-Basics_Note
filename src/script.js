import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

camera.position.z = 5;

const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
const cubeMat = new THREE.MeshBasicMaterial({ color: "red", wireframe: true });
const cube = new THREE.Mesh(cubeGeo, cubeMat);

cube.position.x = -1;

const sphereGeo = new THREE.SphereGeometry(1, 10, 10);
const sphereMat = new THREE.MeshBasicMaterial({
  color: "green",
  wireframe: true,
});
const sphere = new THREE.Mesh(sphereGeo, sphereMat);

sphere.position.x = 1;

// for group
const group = new THREE.Group();
group.add(cube);
group.add(sphere);

group.position.x = 0

scene.add(group)

const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

function animate() {
  window.requestAnimationFrame(animate);
  cube.rotation.y += 0.01;
  sphere.rotation.x += 0.01;
  renderer.render(scene, camera);
}

animate();
