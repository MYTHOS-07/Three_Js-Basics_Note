import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Scene & Camera
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

camera.position.set(2, 1.5, 4);

// Get Canvas
const canvas = document.querySelector("canvas");

//  Lighting
const dirLight = new THREE.DirectionalLight("#ffffff", 2.0);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// Base material (Physical)
const baseMaterial = new THREE.MeshPhysicalMaterial({
  color: "#98dfff",
  roughness: 0.4,
  metalness: 0.1,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
});

// Separate materials per mesh so they can change color independently
const boxMaterial = baseMaterial.clone();
boxMaterial.color.set("#98dfff");

const sphereMaterial = baseMaterial.clone();
sphereMaterial.color.set("#98dfff");

// Geometries
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const box = new THREE.Mesh(boxGeo, boxMaterial);
box.position.x = -1.5;
scene.add(box);

const sphereGeo = new THREE.SphereGeometry(0.7, 32, 32);
const sphere = new THREE.Mesh(sphereGeo, sphereMaterial);
sphere.position.x = 1.5;
scene.add(sphere);

// RayCaster
const rayCaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredObject = null;
let hoveredObjectOriginalColor = 0x000000;

function onPointerMove(event) {

  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

  // Update the ray with the camera and pointer position
  rayCaster.setFromCamera(pointer, camera);

  const intersects = rayCaster.intersectObjects([box, sphere]);
  console.log(intersects);

  if (intersects.length > 0) {
    const hitObject = intersects[0].object;

    // If we're hovering a new object, restore the previous one first
    if (hoveredObject && hoveredObject !== hitObject) {
      hoveredObject.material.color.setHex(hoveredObjectOriginalColor);
    }

    // If this is a new hover target, remember its original color
    if (hoveredObject !== hitObject) {
      hoveredObject = hitObject;
      hoveredObjectOriginalColor = hoveredObject.material.color.getHex();
    }

    // Apply hover highlight with a different color for each element
    if (hoveredObject === box) {
      hoveredObject.material.color.setHex(0xff5555); // red-ish for box
    } else if (hoveredObject === sphere) {
      hoveredObject.material.color.setHex(0x55ff55); // green-ish for sphere
    }
  } else if (hoveredObject) {
    // Raycaster is no longer hitting anything: this is effectively "mouse leave"
    hoveredObject.material.color.setHex(hoveredObjectOriginalColor);
    hoveredObject = null;
  }
}

window.addEventListener("mousemove", onPointerMove);

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

// Controls (Optional)
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

// Animate
function animate() {
  requestAnimationFrame(animate);

  // box.rotation.y += 0.01;
  // sphere.rotation.y += 0.01;

  controls.update();
  renderer.render(scene, camera);
}

animate();

// Resize Handler
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
