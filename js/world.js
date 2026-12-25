
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createWorld(scene) {
  scene.background = new THREE.Color(0x87ceeb);

  scene.add(new THREE.HemisphereLight(0x87ceeb, 0xc69c6d, 2));

  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(30, 60, 20);
  scene.add(sun);

  function block(x,y,z,w,h,d,color) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w,h,d),
      new THREE.MeshStandardMaterial({color})
    );
    mesh.position.set(x,y,z);
    scene.add(mesh);
    return mesh;
  }

  // Terrain
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1000,1000),
    new THREE.MeshStandardMaterial({color:0xc69c6d})
  );
  ground.rotation.x = -Math.PI/2;
  scene.add(ground);

  // Route
  block(0,0.02,0,12,0.04,300,0x303030);

  for(let z=-140;z<150;z+=12) {
    block(0,0.06,z,0.25,0.02,5,0xffffff);
  }

  // Maisons
  function house(x,z,color) {
    block(x,2,z,7,4,7,color);
    block(x,1,z+3.6,1.2,2,0.15,0x54321f);
    block(x,4.1,z,7.4,0.25,7.4,0xb58a5c);
  }

  house(-13,-15,0xd9ad78);
  house(13,-15,0xe6c18b);
  house(-13,15,0xc99b68);
  house(13,15,0xe0b77e);

  // Mosquée
  block(-22,3,-25,12,6,12,0xf0dfbd);

  // Dôme
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(3,24,24),
    new THREE.MeshStandardMaterial({color:0x159957})
  );
  dome.scale.y=0.7;
  dome.position.set(-22,6.3,-25);
  scene.add(dome);

  // Minaret
  block(-22,9,-32,2,12,2,0xf0dfbd);

  const top = new THREE.Mesh(
    new THREE.ConeGeometry(1.5,3,4),
    new THREE.MeshStandardMaterial({color:0x159957})
  );
  top.position.set(-22,16.5,-32);
  scene.add(top);

  // Palmiers simplifiés
  function tree(x,z) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25,0.4,5,8),
      new THREE.MeshStandardMaterial({color:0x70452b})
    );
    trunk.position.set(x,2.5,z);
    scene.add(trunk);

    for(let i=0;i<5;i++) {
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(1.2,5,5),
        new THREE.MeshStandardMaterial({color:0x347c35})
      );
      leaf.rotation.z=Math.PI/2;
      leaf.position.set(x+(i-2)*0.7,5,z);
      scene.add(leaf);
    }
  }

  tree(-10,-5);
  tree(10,-5);
  tree(-10,25);
  tree(10,25);
}
