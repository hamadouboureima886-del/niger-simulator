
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

const player = createPlayer(scene);
createVehicle(scene);

const joystick = document.createElement("div");
joystick.innerHTML = `
<div id="joy-base"><div id="joy-stick"></div></div>
`;
document.body.appendChild(joystick);

const style = document.createElement("style");
style.textContent = `
#joy-base {
 position:fixed; bottom:35px; left:25px;
 width:120px;height:120px;border-radius:50%;
 background:#ffffff55;border:2px solid white;
 display:none;touch-action:none;z-index:10;
}
#joy-stick {
 width:45px;height:45px;border-radius:50%;
 background:#159957;border:2px solid white;
 position:absolute;left:36px;top:36px;
}
`;
document.head.appendChild(style);

let active = false;
let dx = 0, dz = 0;

const base = document.getElementById("joy-base");
const stick = document.getElementById("joy-stick");

base.addEventListener("pointerdown", e => {
 active = true;
 base.setPointerCapture(e.pointerId);
 moveJoy(e);
});

base.addEventListener("pointermove", e => {
 if (active) moveJoy(e);
});

function moveJoy(e) {
 const rect = base.getBoundingClientRect();
 dx = Math.max(-1, Math.min(1, (e.clientX - rect.left - 60) / 40));
 dz = Math.max(-1, Math.min(1, (e.clientY - rect.top - 60) / 40));
 stick.style.transform = `translate(${dx*35}px,${dz*35}px)`;
}

function stopJoy() {
 active = false;
 dx = 0;
 dz = 0;
 stick.style.transform = "translate(0,0)";
}

base.addEventListener("pointerup", stopJoy);
base.addEventListener("pointercancel", stopJoy);

function resize() {
 const w = canvas.clientWidth;
 const h = canvas.clientHeight;
 camera.aspect = w / h;
 camera.updateProjectionMatrix();
 renderer.setSize(w, h, false);
}
window.addEventListener("resize", resize);
resize();

function animate() {
 requestAnimationFrame(animate);

 player.position.x += dx * 0.09;
 player.position.z += dz * 0.09;

 camera.position.set(player.position.x, 5, player.position.z + 10);
 camera.lookAt(player.position.x, 1, player.position.z);

 renderer.render(scene, camera);
}

playButton.addEventListener("click", () => {
 loading.style.display = "none";
 base.style.display = "block";
 animate();
});
