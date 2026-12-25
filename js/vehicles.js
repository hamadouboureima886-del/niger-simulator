
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createVehicle(scene) {
  const car = new THREE.Group();

  // Carrosserie
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.7, 4),
    new THREE.MeshStandardMaterial({ color: 0x16834a })
  );
  body.position.y = 0.8;
  car.add(body);

  // Habitacle
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.8, 2),
    new THREE.MeshStandardMaterial({ color: 0x222b35 })
  );
  cabin.position.set(0, 1.5, -0.2);
  car.add(cabin);

  // Roues
  for (const x of [-1.05, 1.05]) {
    for (const z of [-1.3, 1.3]) {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 0.25, 24),
        new THREE.MeshStandardMaterial({ color: 0x171717 })
      );
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.45, z);
      car.add(wheel);
    }
  }

  car.position.set(4, 0, 0);
  scene.add(car);

  return car;
}
