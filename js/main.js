
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

import { createWorld } from "./world.js";
import { createPlayer } from "./player.js";
import { createVehicle } from "./vehicles.js";

const canvas = document.getElementById("game-canvas");
const loading = document.getElementById("loading");
const playButton = document.getElementById("play-button");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
createWorld(scene);

createPlayer(scene);

const vehicleData = createVehicle(scene);
const car = vehicleData.car;
const wheels = vehicleData.wheels;

// Commandes de conduite
const controls = document.createElement("div");
controls.innerHTML = `
<div id="drive-controls">
  <button id="left">◀</button>
  <button id="right">▶</button>
  <button id="brake">FREIN</button>
  <button id="gas">ACCÉLÉRER</button>
</div>
`;
document.body.appendChild(controls);

// Style des commandes
const style = document.createElement("style");
style.textContent = `
#drive-controls {
 position:fixed;
 bottom:25px;
 right:15px;
 display:none;
 gap:10px;
 z-index:20;
 align-items:center;
}
#drive-controls button {
 border:2px solid white;
 border-radius:14px;
 background:#17232ecc;
 color:white;
 font-weight:bold;
 padding:18px 13px;
 touch-action:none;
}
#drive-controls button:active {
 background:#159957;
}
`;
document.head.appendChild(style);

// Compteur de vitesse
const speedometer = document.createElement("div");

speedometer.innerHTML = `
  <div style="font-size:13px">VITESSE</div>
  <strong id="speed-value" style="font-size:32px">0</strong>
  <span>KM/H</span>
`;

Object.assign(speedometer.style, {
  position: "fixed",
  top: "85px",
  right: "15px",
  padding: "12px 20px",
  background: "#101820dd",
  color: "white",
  border: "2px solid #159957",
  borderRadius: "12px",
  textAlign: "center",
  display: "none",
  zIndex: "30"
});

document.body.appendChild(speedometer);

// États des commandes
let gas = false;
let brake = false;
let left = false;
let right = false;
let speed = 0;

function hold(id, setter) {
 const button = document.getElementById(id);

 button.addEventListener("pointerdown", e => {
  e.preventDefault();
  button.setPointerCapture(e.pointerId);
  setter(true);
 });

 button.addEventListener("pointerup", () => setter(false));
 button.addEventListener("pointercancel", () => setter(false));
 button.addEventListener("lostpointercapture", () => setter(false));
}

hold("gas", v => gas = v);
hold("brake", v => brake = v);
hold("left", v => left = v);
hold("right", v => right = v);

// Adaptation à l'écran
function resize() {
 const w = canvas.clientWidth;
 const h = canvas.clientHeight;

 camera.aspect = w / h;
 camera.updateProjectionMatrix();
 renderer.setSize(w, h, false);
}

window.addEventListener("resize", resize);
resize();

let started = false;

function animate() {
 requestAnimationFrame(animate);

 if (gas) speed = Math.min(speed + 0.004, 0.16);
 else if (brake) speed = Math.max(speed - 0.008, -0.07);
 else speed *= 0.98;

 if (left) car.rotation.y += 0.025;
 if (right) car.rotation.y -= 0.025;

 car.position.x += Math.sin(car.rotation.y) * speed;
 car.position.z += Math.cos(car.rotation.y) * speed;

 wheels.forEach(wheel => {
  wheel.rotation.x += speed * 2;
 });

 // Mise à jour du compteur
 document.getElementById("speed-value").textContent =
  Math.round(Math.abs(speed) * 500);

 // Caméra qui suit la voiture
 camera.position.set(
  car.position.x - Math.sin(car.rotation.y) * 8,
  5,
  car.position.z - Math.cos(car.rotation.y) * 8
 );

 camera.lookAt(car.position.x, 1, car.position.z);

 renderer.render(scene, camera);
}

playButton.addEventListener("click", () => {
 if (started) return;

 started = true;
 loading.style.display = "none";
 document.getElementById("drive-controls").style.display = "flex";
 speedometer.style.display = "block";

 animate();
});
