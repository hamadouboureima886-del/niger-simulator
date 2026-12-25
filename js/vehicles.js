
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createVehicle(scene) {
  const car = new THREE.Group();

  const paint = new THREE.MeshStandardMaterial({
    color: 0x16834a,
    metalness: 0.65,
    roughness: 0.3
  });

  const glass = new THREE.MeshStandardMaterial({
    color: 0x172b3a,
    metalness: 0.4,
    roughness: 0.2
  });

  function part(geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    car.add(mesh);
    return mesh;
  }

  // Carrosserie
  part(new THREE.BoxGeometry(2,0.65,4),paint,0,0.8,0);

  // Habitacle
  part(new THREE.BoxGeometry(1.65,0.8,2),glass,0,1.5,-0.2);

  // Roues
  const wheels = [];
  for (const x of [-1.05,1.05]) {
    for (const z of [-1.3,1.3]) {
      const wheel = part(
        new THREE.CylinderGeometry(0.43,0.43,0.25,24),
        new THREE.MeshStandardMaterial({color:0x151515}),
        x,0.45,z
      );
      wheel.rotation.z = Math.PI/2;
      wheels.push(wheel);
    }
  }

  // Phares
  for (const x of [-0.65,0.65]) {
    part(new THREE.BoxGeometry(0.4,0.2,0.1),
      new THREE.MeshStandardMaterial({color:0xffffcc}),
      x,0.85,2.05);
  }

  car.position.set(4,0,0);
  scene.add(car);

  return { car, wheels };
}
