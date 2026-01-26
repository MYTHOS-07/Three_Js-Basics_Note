import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";

// scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

// Camera
camera.position.z = 2;

// light
const light = new THREE.DirectionalLight("white", 10);
light.position.set(2, 2, 2);
// scene.add(light);

// texture loader
// Earth
let textureLoader = new THREE.TextureLoader();
let tex = textureLoader.load("./Earth.jpg");

// clouds
let tex2 = textureLoader.load("./clouds.jpg");
tex.colorSpace = THREE.SRGBColorSpace;

// sphere
const earthGeo = new THREE.SphereGeometry(1, 250, 250);
const earthMat = new THREE.MeshPhysicalMaterial({ map: tex });
const earth = new THREE.Mesh(earthGeo, earthMat);
scene.add(earth);

// another sphere
const cloudGeo = new THREE.SphereGeometry(1.01, 250, 250);
const cloudMat = new THREE.MeshPhysicalMaterial({ alphaMap: tex2 });
cloudMat.transparent = true;
const cloud = new THREE.Mesh(cloudGeo, cloudMat);
scene.add(cloud);

// HDRI lightning
let hdri = new RGBELoader();
hdri.load(
  "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/buikslotermeerplein_4k.hdr",
  (hdritexture) => {
    hdritexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = hdritexture;
    // scene.background = hdritexture;
  },
);

// rendering model
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

// clock for setting equal frames
let clock = new THREE.Clock();

// OrbitControls
const controls = new OrbitControls(camera, canvas);
controls.update();

function animate() {
  window.requestAnimationFrame(animate);
  cloud.rotation.y = clock.getElapsedTime() * 0.02;
  earth.rotation.y = clock.getElapsedTime() * 0.01;
  controls.update();
  renderer.render(scene, camera);
}

animate();
