
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createWorld(scene) {
  scene.background = new THREE.Color(0x87ceeb);

  scene.add(new THREE.HemisphereLight(0x87ceeb, 0xc69c6d, 2));

  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(30, 60, 20);
  scene.add(sun);

  // Terrain
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1000, 1000),
    new THREE.MeshStandardMaterial({ color: 0xc69c6d })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  // Route principale
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 300),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.y = 0.01;
  scene.add(road);

  // Maisons
  function house(x, z, color) {
    const building = new THREE.Mesh(
      new THREE.BoxGeometry(7, 4, 7),
      new THREE.MeshStandardMaterial({ color })
    );
    building.position.set(x, 2, z);
    scene.add(building);

    const door = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 2.2, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x54321f })
    );
    door.position.set(x, 1.1, z + 3.58);
    scene.add(door);
  }

  house(-12, -15, 0xd9ad78);
  house(12, -15, 0xe6c18b);
  house(-12, 15, 0xc99b68);
  house(12, 15, 0xe0b77e);

  // Arbres
  function tree(x, z) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.4, 3),
      new THREE.MeshStandardMaterial({ color: 0x70452b })
    );
    trunk.position.set(x, 1.5, z);
    scene.add(trunk);

    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(2, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x347c35 })
    );
    leaves.position.set(x, 3.5, z);
    scene.add(leaves);
  }

  tree(-9, -5);
  tree(9, -5);
  tree(-9, 25);
  tree(9, 25);
}
