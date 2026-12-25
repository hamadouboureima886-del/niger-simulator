
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createPlayer(scene) {
  const player = new THREE.Group();

  // Corps
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1.2, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x159957 })
  );
  body.position.y = 1.1;
  player.add(body);

  // Tête
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xb87945 })
  );
  head.position.y = 2;
  player.add(head);

  // Position de départ
  player.position.set(0, 0, 5);
  scene.add(player);

  return player;
}
