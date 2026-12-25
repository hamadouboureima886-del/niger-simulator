
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createWorld(scene) {
  // Ciel
  scene.background = new THREE.Color(0x87ceeb);

  // Lumière du soleil
  const sunlight = new THREE.DirectionalLight(0xffffff, 2);
  sunlight.position.set(50, 80, 30);
  scene.add(sunlight);

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  // Sol sablonneux
  const groundGeometry = new THREE.PlaneGeometry(500, 500);
  const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0xc69c6d
  });

  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  // Soleil
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(8, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd45c })
  );
  sun.position.set(60, 70, -100);
  scene.add(sun);

  return ground;
}
