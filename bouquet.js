import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const container = document.getElementById('bouquet-container');
const width = container.clientWidth;
const height = container.clientHeight;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
camera.position.set(2.5, 1.8, 4.5);
camera.lookAt(0, 0.2, 0);

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.8;
controls.target.set(0, 0.2, 0);
controls.maxPolarAngle = Math.PI / 2.2;
controls.minPolarAngle = Math.PI / 6;

camera.position.set(2.5, 1.2, 4);
controls.update();

const hemiLight = new THREE.HemisphereLight(0xffeeb1, 0x080020, 1.2);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffd180, 1.8);
dirLight.position.set(3, 5, 4);
dirLight.castShadow = true;
scene.add(dirLight);

const fillLight = new THREE.DirectionalLight(0xff8833, 0.6);
fillLight.position.set(-3, 1, -2);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xffdd99, 1.0);
rimLight.position.set(0, -2, 5);
scene.add(rimLight);

const ambientLight = new THREE.AmbientLight(0x442211, 0.3);
scene.add(ambientLight);

const bouquetGroup = new THREE.Group();
scene.add(bouquetGroup);

function createPetal(color, x, y, z, rotX, rotZ, scale, widthScale) {
  const geo = new THREE.SphereGeometry(0.055 * scale, 6, 5);
  const mat = new THREE.MeshStandardMaterial({
    color: color,
    roughness: 0.6,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.set(widthScale || 1.3, 0.35, 1);
  mesh.position.set(x, y, z);
  mesh.rotation.x = rotX;
  mesh.rotation.z = rotZ;
  mesh.castShadow = true;
  return mesh;
}

function createRoseFlower(color, bloomScale) {
  const s = bloomScale || 1;
  const group = new THREE.Group();
  const baseColor = new THREE.Color(color);

  const innerColor = baseColor.clone().lerp(new THREE.Color(0xffffff), 0.15);
  const outerColor = baseColor.clone().lerp(new THREE.Color(0x000000), 0.15);

  const innerCount = 6;
  const outerCount = 10;

  for (let i = 0; i < innerCount; i++) {
    const angle = (i / innerCount) * Math.PI * 2 + Math.random() * 0.2;
    const radius = 0.08 * s;
    const height = 0.04 * s + Math.random() * 0.02 * s;
    const petal = createPetal(
      innerColor,
      Math.cos(angle) * radius * 0.7,
      0.06 * s + height,
      Math.sin(angle) * radius * 0.7,
      -0.6 + Math.random() * 0.3,
      angle + Math.random() * 0.2,
      s,
      1.1
    );
    group.add(petal);
  }

  for (let i = 0; i < outerCount; i++) {
    const angle = (i / outerCount) * Math.PI * 2 + Math.random() * 0.3;
    const radius = 0.14 * s + Math.random() * 0.03 * s;
    const height = -0.01 * s + Math.random() * 0.03 * s;
    const petal = createPetal(
      outerColor,
      Math.cos(angle) * radius,
      0.03 * s + height,
      Math.sin(angle) * radius,
      -1.0 + Math.random() * 0.4,
      angle + 0.3,
      s,
      1.4
    );
    group.add(petal);
  }

  const bud = new THREE.Mesh(
    new THREE.SphereGeometry(0.035 * s, 7, 6),
    new THREE.MeshStandardMaterial({ color: innerColor, roughness: 0.7 })
  );
  bud.position.y = 0.08 * s;
  bud.scale.y = 0.7;
  group.add(bud);

  const sepal = new THREE.Mesh(
    new THREE.ConeGeometry(0.07 * s, 0.04 * s, 5),
    new THREE.MeshStandardMaterial({ color: 0x2d5a27, roughness: 0.9 })
  );
  sepal.position.y = 0.02 * s;
  group.add(sepal);

  return group;
}

function createBabysBreath(posX, posY, posZ, scale) {
  const s = scale || 1;
  const group = new THREE.Group();

  const bloomMat = new THREE.MeshStandardMaterial({
    color: 0xffffee,
    roughness: 0.3,
    metalness: 0.0,
    emissive: 0xffffcc,
    emissiveIntensity: 0.15
  });

  const stemMat = new THREE.MeshStandardMaterial({
    color: 0x3a7a33,
    roughness: 0.9
  });

  const count = 4 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.3;
    const r = 0.04 * s + Math.random() * 0.03 * s;
    const h = Math.random() * 0.06 * s;
    const size = 0.02 * s + Math.random() * 0.015 * s;

    const flower = new THREE.Mesh(
      new THREE.SphereGeometry(size, 5, 4),
      bloomMat
    );
    flower.position.set(
      Math.cos(a) * r,
      0.08 * s + h,
      Math.sin(a) * r
    );
    group.add(flower);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.003 * s, 0.005 * s, 0.06 * s + h, 3),
      stemMat
    );
    stem.position.set(
      Math.cos(a) * r * 0.5,
      0.03 * s + h * 0.5,
      Math.sin(a) * r * 0.5
    );
    group.add(stem);
  }

  const mainStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.005 * s, 0.008 * s, 0.15 * s, 4),
    stemMat
  );
  mainStem.position.y = -0.08 * s;
  group.add(mainStem);

  group.position.set(posX, posY, posZ);
  return group;
}

function createLeaf(posX, posY, posZ, rotZ, rotY, scale) {
  const s = scale || 1;
  const group = new THREE.Group();

  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x2d6a27,
    roughness: 0.8,
    side: THREE.DoubleSide
  });

  const leaf = new THREE.Mesh(
    new THREE.SphereGeometry(0.04 * s, 5, 4),
    leafMat
  );
  leaf.scale.set(2.2, 0.08, 1);
  leaf.position.set(0.06 * s, 0, 0);
  group.add(leaf);

  const vein = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003 * s, 0.004 * s, 0.08 * s, 3),
    new THREE.MeshStandardMaterial({ color: 0x1a4a17 })
  );
  vein.rotation.z = Math.PI / 2;
  vein.position.set(0.05 * s, 0, 0);
  group.add(vein);

  group.position.set(posX, posY, posZ);
  group.rotation.z = rotZ || 0.5;
  group.rotation.y = rotY || 0;
  return group;
}

const flowerColors = [
  [0x8B0020, 1.0],
  [0xB2222B, 0.9],
  [0xDC1450, 0.85],
  [0xCC1155, 0.8],
  [0xAA2255, 0.75],
  [0xFF4060, 0.7],
  [0xDD2255, 0.65],
  [0x991133, 0.6]
];

const positions = [
  { x: 0, y: 0.45, z: 0, scale: 1.1 },
  { x: 0.25, y: 0.30, z: 0.15, scale: 0.9 },
  { x: -0.25, y: 0.30, z: 0.15, scale: 0.9 },
  { x: 0.30, y: 0.15, z: -0.10, scale: 0.8 },
  { x: -0.30, y: 0.15, z: -0.10, scale: 0.8 },
  { x: 0.10, y: 0.20, z: 0.30, scale: 0.85 },
  { x: -0.10, y: 0.20, z: 0.30, scale: 0.85 },
  { x: 0, y: 0.08, z: -0.20, scale: 0.7 }
];

for (let i = 0; i < positions.length; i++) {
  const p = positions[i];
  const color = flowerColors[i % flowerColors.length][0];
  const scale = p.scale * (0.8 + Math.random() * 0.3);

  const flower = createRoseFlower(color, scale);

  const tiltX = (Math.random() - 0.5) * 0.3;
  const tiltZ = (Math.random() - 0.5) * 0.3;
  flower.rotation.x = tiltX;
  flower.rotation.z = tiltZ;

  flower.position.set(p.x, p.y, p.z);
  bouquetGroup.add(flower);
}

const bbPositions = [
  { x: 0.40, y: 0.35, z: 0.20 },
  { x: -0.40, y: 0.35, z: 0.20 },
  { x: 0.35, y: 0.20, z: -0.25 },
  { x: -0.35, y: 0.20, z: -0.25 },
  { x: 0.15, y: 0.40, z: 0.35 },
  { x: -0.15, y: 0.40, z: 0.35 },
  { x: 0, y: 0.10, z: -0.35 },
  { x: 0.20, y: 0.05, z: 0.30 }
];

for (const pos of bbPositions) {
  const bb = createBabysBreath(
    pos.x + (Math.random() - 0.5) * 0.1,
    pos.y + (Math.random() - 0.5) * 0.08,
    pos.z + (Math.random() - 0.5) * 0.1,
    0.7 + Math.random() * 0.5
  );
  bouquetGroup.add(bb);
}

function createStem(x1, y1, z1, x2, y2, z2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dz = z2 - z1;
  const length = Math.sqrt(dx * dx + dy * dy + dz * dz);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.025, length, 5),
    new THREE.MeshStandardMaterial({ color: 0x2a5a23, roughness: 0.9 })
  );

  stem.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
  stem.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(dx, dy, dz).normalize()
  );
  stem.castShadow = true;
  return stem;
}

const stemEndY = -0.30;
for (const p of positions) {
  const offset = (Math.random() - 0.5) * 0.06;
  const stem = createStem(
    p.x, p.y - 0.15, p.z,
    p.x * 0.3 + offset, stemEndY, p.z * 0.3 + (Math.random() - 0.5) * 0.06
  );
  bouquetGroup.add(stem);
}

const leafPositions = [
  { x: 0.15, y: -0.10, z: 0.10, rz: 0.8, ry: 0.3, s: 0.8 },
  { x: -0.15, y: -0.10, z: 0.10, rz: -0.8, ry: -0.3, s: 0.8 },
  { x: 0.20, y: -0.20, z: -0.05, rz: 0.6, ry: 1.0, s: 0.7 },
  { x: -0.20, y: -0.20, z: -0.05, rz: -0.6, ry: -1.0, s: 0.7 },
  { x: 0.10, y: -0.25, z: 0.15, rz: 0.9, ry: 0.6, s: 0.65 },
  { x: -0.10, y: -0.25, z: 0.15, rz: -0.9, ry: -0.6, s: 0.65 }
];

for (const lp of leafPositions) {
  const leaf = createLeaf(lp.x, lp.y, lp.z, lp.rz, lp.ry, lp.s);
  bouquetGroup.add(leaf);
}

const wrapMat = new THREE.MeshStandardMaterial({
  color: 0x8B2040,
  roughness: 0.7,
  metalness: 0.05,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.7
});

const wrap = new THREE.Mesh(
  new THREE.ConeGeometry(0.35, 0.25, 12, 1, true),
  wrapMat
);
wrap.position.y = -0.28;
wrap.rotation.y = 0.3;
wrap.scale.x = 1.4;
wrap.scale.z = 1.2;
bouquetGroup.add(wrap);

wrap.position.y = -0.30;

const ribbonMat = new THREE.MeshStandardMaterial({
  color: 0xD4AF37,
  roughness: 0.3,
  metalness: 0.6
});

for (let i = 0; i < 4; i++) {
  const angle = (i / 4) * Math.PI * 2 + 0.2;
  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.35, 0.01),
    ribbonMat
  );
  ribbon.position.set(
    Math.cos(angle) * 0.28,
    -0.18,
    Math.sin(angle) * 0.24
  );
  ribbon.rotation.z = angle * 0.5;
  ribbon.rotation.y = -angle;
  bouquetGroup.add(ribbon);
}

bouquetGroup.position.y = 0;

function resizeRenderer() {
  const containerEl = document.getElementById('bouquet-container');
  const w = containerEl.clientWidth;
  const h = containerEl.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

window.addEventListener('resize', resizeRenderer);

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();

const styleEl = document.createElement('style');
styleEl.textContent = `
  #bouquet-container canvas {
    display: block;
    width: 100% !important;
    height: 100% !important;
  }
`;
document.head.appendChild(styleEl);

setTimeout(function () {
  bouquetGroup.rotation.y = 0.2;
}, 100);
