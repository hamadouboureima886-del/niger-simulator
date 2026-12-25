
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

import { createWorld } from "./world.js";
import { createPlayer } from "./player.js";
import { createVehicle } from "./vehicles.js";

const canvas = document.getElementById("game-canvas");
const loading = document.getElementById("loading");
const playButton = document.getElementById("play-button");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 5, 10);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

createWorld(scene);
const player = createPlayer(scene);
const vehicle = createVehicle(scene);

function animate() {
  requestAnimationFrame(animate);
  camera.lookAt(player.position.x, 1, player.position.z);
  renderer.render(scene, camera);
}

playButton.addEventListener("click", () => {
  loading.style.display = "none";
  animate();
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
