// Realistic construction-site scene for the Research page.
// Tower crane lifting a steel bundle over a building under construction,
// lit by a low evening sun with soft shadows and sky reflections.
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { createAgents } from './agents';

type Hud = { log?: HTMLElement | null };

const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

// ---------- procedural textures ----------
function canvasTex(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, repeat = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function noise(g: CanvasRenderingContext2D, s: number, n: number, rgb: [number, number, number], spread: number, alpha = 0.25, size = 2) {
  for (let i = 0; i < n; i++) {
    const v = (rand() - 0.5) * spread;
    g.fillStyle = `rgba(${rgb[0] + v | 0},${rgb[1] + v | 0},${rgb[2] + v | 0},${alpha})`;
    const r = size * (0.5 + rand());
    g.fillRect(rand() * s, rand() * s, r, r);
  }
}
function blotches(g: CanvasRenderingContext2D, s: number, n: number, col: string, max: number) {
  for (let i = 0; i < n; i++) {
    const x = rand() * s, y = rand() * s, r = max * (0.3 + rand());
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, col);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
}
const concreteTex = () => canvasTex(512, (g, s) => {
  g.fillStyle = '#a7a59f'; g.fillRect(0, 0, s, s);
  blotches(g, s, 40, 'rgba(120,116,108,0.18)', 90);
  blotches(g, s, 30, 'rgba(200,198,190,0.15)', 70);
  noise(g, s, 26000, [160, 157, 150], 60, 0.22, 1.6);
  // formwork joints
  g.strokeStyle = 'rgba(90,88,82,0.25)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * s / 4); g.lineTo(s, i * s / 4); g.stroke(); }
});
const groundTex = () => canvasTex(1024, (g, s) => {
  g.fillStyle = '#8d8070'; g.fillRect(0, 0, s, s);
  blotches(g, s, 90, 'rgba(96,84,68,0.28)', 140);
  blotches(g, s, 60, 'rgba(170,160,140,0.22)', 120);
  noise(g, s, 90000, [130, 120, 104], 80, 0.35, 2.2);
  // tyre tracks
  g.strokeStyle = 'rgba(70,62,52,0.22)'; g.lineWidth = 14;
  for (let k = 0; k < 3; k++) {
    g.beginPath(); const y = rand() * s;
    g.moveTo(0, y); g.bezierCurveTo(s * 0.3, y + 200 * (rand() - 0.5), s * 0.7, y + 200 * (rand() - 0.5), s, y + 80 * (rand() - 0.5)); g.stroke();
  }
}, 6);
const brickTex = () => canvasTex(512, (g, s) => {
  g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, s, s);
  const bh = s / 16, bw = s / 6;
  for (let r = 0; r < 16; r++) for (let c = -1; c < 7; c++) {
    const x = c * bw + (r % 2 ? bw / 2 : 0);
    const v = (rand() - 0.5) * 30;
    g.fillStyle = `rgb(${156 + v | 0},${74 + v * 0.6 | 0},${54 + v * 0.5 | 0})`;
    g.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4);
  }
  noise(g, s, 12000, [120, 80, 60], 60, 0.2, 1.5);
}, 1);
const plyTex = () => canvasTex(256, (g, s) => {
  g.fillStyle = '#c9a368'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(140,100,50,${0.08 + rand() * 0.1})`; g.lineWidth = 1 + rand() * 2; g.beginPath(); const y = rand() * s; g.moveTo(0, y); g.bezierCurveTo(s / 3, y + 6, s * 2 / 3, y - 6, s, y + 3); g.stroke(); }
  g.strokeStyle = 'rgba(80,60,30,0.5)'; g.lineWidth = 3; g.strokeRect(0, 0, s, s);
});
const corrugTex = (base: string) => canvasTex(256, (g, s) => {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  for (let x = 0; x < s; x += 16) { const grd = g.createLinearGradient(x, 0, x + 16, 0); grd.addColorStop(0, 'rgba(0,0,0,0.18)'); grd.addColorStop(0.5, 'rgba(255,255,255,0.12)'); grd.addColorStop(1, 'rgba(0,0,0,0.18)'); g.fillStyle = grd; g.fillRect(x, 0, 16, s); }
  blotches(g, s, 12, 'rgba(90,60,40,0.15)', 50);
});

// ---------- instanced beams ----------
class Beams {
  mats: THREE.Matrix4[] = [];
  private up = new THREE.Vector3(0, 1, 0);
  add(a: THREE.Vector3, b: THREE.Vector3, t: number) {
    const d = new THREE.Vector3().subVectors(b, a);
    const len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(this.up, d.clone().normalize());
    const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(t, len, t));
    this.mats.push(m);
  }
  build(mat: THREE.Material, round = false) {
    const geo = round ? new THREE.CylinderGeometry(0.5, 0.5, 1, 6) : new THREE.BoxGeometry(1, 1, 1);
    const mesh = new THREE.InstancedMesh(geo, mat, this.mats.length);
    this.mats.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.castShadow = true; mesh.receiveShadow = true;
    return mesh;
  }
}
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function box(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function mountSite(host: HTMLElement, hud: Hud) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.62;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1.3, 0.5, 3000);

  // ---------- sky + sun ----------
  const sky = new Sky();
  sky.scale.setScalar(4000);
  const su = sky.material.uniforms;
  su.rayleigh.value = 1.5; su.mieCoefficient.value = 0.02; su.mieDirectionalG.value = 0.82;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 17), THREE.MathUtils.degToRad(-62));
  su.sunPosition.value.copy(sunDir);
  scene.add(sky);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const skyEnv = new Sky(); skyEnv.scale.setScalar(4000);
  Object.assign(skyEnv.material.uniforms.sunPosition.value, sunDir);
  skyEnv.material.uniforms.rayleigh.value = 1.5; skyEnv.material.uniforms.mieCoefficient.value = 0.02;
  envScene.add(skyEnv);
  scene.environment = pmrem.fromScene(envScene).texture;
  scene.environmentIntensity = 0.75;
  scene.fog = new THREE.Fog(0xcdd3d6, 110, 760);

  const sun = new THREE.DirectionalLight(0xffd9a8, 3.2);
  sun.position.copy(sunDir).multiplyScalar(120);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera as THREE.OrthographicCamera;
  sc.left = -75; sc.right = 75; sc.top = 75; sc.bottom = -75; sc.near = 10; sc.far = 320;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x6b5a45, 0.7));

  // ---------- materials ----------
  const mConc = new THREE.MeshStandardMaterial({ map: concreteTex(), roughness: 0.92, color: 0xffffff });
  const mConcDark = new THREE.MeshStandardMaterial({ map: concreteTex(), roughness: 0.95, color: 0xb8b6b0 });
  const mGround = new THREE.MeshStandardMaterial({ map: groundTex(), roughness: 1 });
  const mGlass = new THREE.MeshStandardMaterial({ color: 0x9fb4c2, metalness: 0.92, roughness: 0.07, envMapIntensity: 1.6 });
  const mMullion = new THREE.MeshStandardMaterial({ color: 0x3b3f45, metalness: 0.8, roughness: 0.35 });
  const mBrick = new THREE.MeshStandardMaterial({ map: brickTex(), roughness: 0.9 });
  const mPly = new THREE.MeshStandardMaterial({ map: plyTex(), roughness: 0.8 });
  const mCrane = new THREE.MeshStandardMaterial({ color: 0xb8232c, metalness: 0.55, roughness: 0.42 });
  const mSteel = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.9, roughness: 0.35 });
  const mRebar = new THREE.MeshStandardMaterial({ color: 0x6b4a36, metalness: 0.6, roughness: 0.7 });
  const mScaff = new THREE.MeshStandardMaterial({ color: 0xa9adb2, metalness: 0.85, roughness: 0.3 });
    const mPrimer = new THREE.MeshStandardMaterial({ color: 0x7a2e22, metalness: 0.4, roughness: 0.6 });
  const mDark = new THREE.MeshStandardMaterial({ color: 0x1d1f23, metalness: 0.3, roughness: 0.5 });
  const mCable = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.9, roughness: 0.4 });
  const mYellow = new THREE.MeshStandardMaterial({ color: 0xe0a722, roughness: 0.55 });
  const mWhite = new THREE.MeshStandardMaterial({ color: 0xf1f0ec, roughness: 0.6 });

  // ---------- ground ----------
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), mGround);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
  (mGround.map as THREE.Texture).repeat.set(40, 40);
  scene.add(ground);
  box(34, 0.3, 26, mConcDark, 0, 0.15, 0, scene); // slab on grade

  // ---------- building under construction ----------
  const bld = new THREE.Group(); scene.add(bld);
  const FH = 3.6, LEVELS = 6;
  const xs = [-12, -6, 0, 6, 12], zs = [-8, 0, 8];
  for (let l = 0; l < LEVELS; l++) {
    const y0 = 0.3 + l * FH;
    // columns
    for (const x of xs) for (const z of zs) box(0.55, FH - 0.32, 0.55, mConc, x, y0 + (FH - 0.32) / 2, z, bld);
    // slab above (top level only partly cast)
    if (l < LEVELS - 1) box(25.2, 0.32, 17.2, mConc, 0, y0 + FH - 0.16, 0, bld);
    else {
      box(12.6, 0.32, 17.2, mConc, -6.3, y0 + FH - 0.16, 0, bld);
      box(12.6, 0.06, 17.2, mPly, 6.3, y0 + FH - 0.35, 0, bld); // formwork deck
      // props under formwork
      const props = new Beams();
      for (let x = 1; x < 12.5; x += 1.6) for (let z = -8; z <= 8; z += 1.6) props.add(V(x, y0, z), V(x, y0 + FH - 0.38, z), 0.06);
      bld.add(props.build(mScaff, true));
    }
  }
  // starter bars sticking out of the top columns
  const rebar = new Beams();
  const topY = 0.3 + LEVELS * FH;
  for (const x of xs) for (const z of zs) for (const dx of [-0.18, 0.18]) for (const dz of [-0.18, 0.18]) rebar.add(V(x + dx, topY - 0.3, z + dz), V(x + dx, topY + 1.3, z + dz), 0.035);
  // mesh on the formwork
  for (let x = 0.4; x < 12.5; x += 0.5) rebar.add(V(x, topY - 0.28, -8.5), V(x, topY - 0.28, 8.5), 0.02);
  bld.add(rebar.build(mRebar, true));

  // curtain wall on the lower three floors (front and side)
  const mull = new Beams();
  const glassH = FH * 3 - 0.2;
  const front = new THREE.Mesh(new THREE.PlaneGeometry(24.6, glassH), mGlass);
  front.position.set(0, 0.3 + glassH / 2, 8.62); bld.add(front);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(16.6, glassH), mGlass);
  side.rotation.y = Math.PI / 2; side.position.set(12.62, 0.3 + glassH / 2, 0); bld.add(side);
  for (let x = -12.3; x <= 12.31; x += 1.5) mull.add(V(x, 0.3, 8.7), V(x, 0.3 + glassH, 8.7), 0.09);
  for (let z = -8.3; z <= 8.31; z += 1.5) mull.add(V(12.7, 0.3, z), V(12.7, 0.3 + glassH, z), 0.09);
  for (let l = 0; l <= 3; l++) { const y = 0.3 + l * FH - (l === 3 ? 0.2 : 0); mull.add(V(-12.3, y, 8.72), V(12.3, y, 8.72), 0.14); mull.add(V(12.72, y, -8.3), V(12.72, y, 8.3), 0.14); }
  bld.add(mull.build(mMullion));
  // brick infill on floor 4, partly done
  for (let i = 0; i < 3; i++) box(5.4, FH - 0.32, 0.22, mBrick, -9 + i * 6, 0.3 + 3 * FH + (FH - 0.32) / 2, 8.5, bld);
  box(5.4, 1.4, 0.22, mBrick, 9, 0.3 + 3 * FH + 0.7, 8.5, bld);
  // edge protection on upper floors
  const rails = new Beams();
  for (let l = 4; l <= LEVELS; l++) { const y = 0.3 + l * FH; for (const h of [0.5, 1.05]) { rails.add(V(-12.6, y + h, 8.75), V(12.6, y + h, 8.75), 0.05); rails.add(V(12.75, y + h, -8.6), V(12.75, y + h, 8.6), 0.05); } }
  bld.add(rails.build(mYellow));

  // scaffold on the left face
  const sc2 = new Beams();
  const sx = -13.6;
  for (let z = -8; z <= 8; z += 2) for (const ox of [0, -1.2]) sc2.add(V(sx + ox, 0.3, z), V(sx + ox, topY + 1, z), 0.06);
  for (let y = 2; y <= topY + 1; y += 2) { for (const ox of [0, -1.2]) sc2.add(V(sx + ox, y, -8), V(sx + ox, y, 8), 0.05); for (let z = -8; z <= 8; z += 2) sc2.add(V(sx, y, z), V(sx - 1.2, y, z), 0.05); }
  for (let z = -8; z < 8; z += 2) sc2.add(V(sx - 1.2, 0.3, z), V(sx - 1.2, topY - 2, z + 2), 0.04);
  bld.add(sc2.build(mScaff, true));
  for (let y = 2; y <= topY; y += 4) box(1.2, 0.05, 16, mPly, sx - 0.6, y + 0.05, 0, bld);

  // ---------- site props: a clean demo layout ----------
  const sign = (text: string, bg: string, fg: string, w = 1024, h = 160) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.font = `700 ${Math.round(h * 0.5)}px "Times New Roman", Times, serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
  };
  // ON SITE: one site office cabin next to the building
  const mCont = new THREE.MeshStandardMaterial({ map: corrugTex('#e8e4da'), roughness: 0.6, metalness: 0.2 });
  const so = new THREE.Group(); so.position.set(22, 0.3, 16); scene.add(so);
  box(7.5, 3.2, 3.2, mCont, 0, 1.6, 0, so);
  box(7.9, 0.2, 3.6, mWhite, 0, 3.3, 0, so);
  for (const x of [-2.4, 0.9, 2.6]) box(1.3, 1.0, 0.06, mGlass, x, 1.95, 1.62, so);
  box(1.0, 2.2, 0.06, mDark, -0.8, 1.1, 1.62, so); // door
  box(1.6, 0.25, 0.9, mConcDark, -0.8, 0.12, 2.1, so); // step
  const soSign = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.05), sign('SITE OFFICE', '#191b20', '#ffffff'));
  soSign.position.set(0, 4.3, 0.06); so.add(soSign);
  box(6.8, 1.2, 0.08, mDark, 0, 4.3, 0, so);
  for (const x of [-2.8, 2.8]) box(0.1, 1.0, 0.1, mDark, x, 3.6, 0, so);
  // site hoarding along the front and the west side: the line between on site and off site
  const mHoard = new THREE.MeshStandardMaterial({ color: 0xf3f2ee, roughness: 0.7 });
  for (let x = -31; x < 40; x += 2.5) { box(2.42, 2.2, 0.08, mHoard, x + 1.25, 1.1, 30, scene); box(2.42, 0.25, 0.09, mCrane, x + 1.25, 1.9, 30.01, scene); }
  for (let z = -22; z < 30; z += 2.5) { box(0.08, 2.2, 2.42, mHoard, -31, 1.1, z + 1.25, scene); box(0.09, 0.25, 2.42, mCrane, -31.01, 1.9, z + 1.25, scene); }
  // OFF SITE: the head office, outside the hoarding
  const mPave = new THREE.MeshStandardMaterial({ color: 0xd9dcdf, roughness: 0.85 });
  const mOfficeGlass = new THREE.MeshStandardMaterial({ color: 0xcfe3ee, metalness: 0.2, roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  box(17, 0.12, 16, mPave, -39.5, 0.06, 12, scene);
  const ho = new THREE.Group(); ho.position.set(-38.75, 0.12, 11); scene.add(ho);
  const OW = 12, OH = 7.2, OD = 8;
  box(OW, 0.3, OD, mWhite, 0, 0.15, 0, ho);
  box(OW + 0.6, 0.5, OD + 0.6, mWhite, 0, OH + 0.25, 0, ho);
  for (const x of [-OW / 2, OW / 2]) for (const z of [-OD / 2, OD / 2]) box(0.22, OH, 0.22, mMullion, x, OH / 2, z, ho);
  const glassBox = new THREE.Mesh(new THREE.BoxGeometry(OW - 0.1, OH - 0.3, OD - 0.1), mOfficeGlass);
  glassBox.position.y = OH / 2 + 0.15; glassBox.renderOrder = 2; ho.add(glassBox);
  for (let x = -OW / 2 + 3; x < OW / 2 - 0.1; x += 3) box(0.08, OH - 0.3, 0.08, mMullion, x, OH / 2 + 0.15, OD / 2, ho);
  const hoSign = new THREE.Mesh(new THREE.PlaneGeometry(9, 0.9), sign('HEAD OFFICE', '#ca2230', '#ffffff'));
  hoSign.position.set(0, OH + 0.25, OD / 2 + 0.31); ho.add(hoSign);
  // desks with screens
  const mScreen = new THREE.MeshStandardMaterial({ color: 0x9fd3ff, emissive: 0x3a7bd5, emissiveIntensity: 0.7 });
  for (const x of [-3, 3]) {
    box(3.6, 0.18, 1.8, mWhite, x, 2.3, -1.6, ho);
    for (const dx of [-1.6, 1.6]) box(0.12, 2.2, 1.6, mMullion, x + dx, 1.2, -1.6, ho);
    box(1.8, 1.1, 0.1, mDark, x, 3.1, -2.2, ho);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.9), mScreen); sc.position.set(x, 3.1, -2.14); ho.add(sc);
  }
  // a wall screen with the programme
  box(4.5, 2.4, 0.1, mDark, 0, 4.6, -OD / 2 + 0.2, ho);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1), mScreen); wall.position.set(0, 4.6, -OD / 2 + 0.26); ho.add(wall);

  // ---------- tower crane ----------
  const H = 44, A = 1.9; // mast height and section
  const crane = new THREE.Group(); crane.position.set(-21, 0.3, -12); scene.add(crane);
  box(6, 1.6, 6, mConcDark, 0, 0.5, 0, crane); // foundation
  const mast = new Beams();
  const c4 = [V(-A / 2, 0, -A / 2), V(A / 2, 0, -A / 2), V(A / 2, 0, A / 2), V(-A / 2, 0, A / 2)];
  for (const c of c4) mast.add(V(c.x, 1.3, c.z), V(c.x, H, c.z), 0.16);
  for (let y = 1.3; y < H - 0.1; y += 2.4) for (let i = 0; i < 4; i++) {
    const a = c4[i], b = c4[(i + 1) % 4];
    mast.add(V(a.x, y, a.z), V(b.x, y, b.z), 0.09);
    mast.add(V(a.x, y, a.z), V(b.x, Math.min(y + 2.4, H), b.z), 0.07);
  }
  crane.add(mast.build(mCrane));
  // ladder/cable down the mast
  const lad = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, H), mCable); lad.position.set(0, H / 2, A / 2 - 0.2); crane.add(lad);

  const slew = new THREE.Group(); slew.position.y = H; crane.add(slew);
  box(A + 0.6, 0.9, A + 0.6, mCrane, 0, 0.45, 0, slew); // slewing unit
  const cab = box(1.8, 2.1, 1.7, mWhite, 0.2, 1.9, A / 2 + 0.95, slew);
  box(0.05, 1.2, 1.5, mGlass, 1.12, 2.1, A / 2 + 0.95, slew);
  box(1.6, 1.2, 0.05, mGlass, 0.2, 2.1, A / 2 + 1.82, slew);
  const top = new Beams();
  const apex = V(0, 11, 0);
  for (const c of c4) top.add(V(c.x * 0.9, 0.9, c.z * 0.9), apex, 0.14); // cathead
  // jib: triangular lattice along +x
  const JL = 52, JH = 1.9;
  const jb = (x: number) => [V(x, 0.9, -0.85), V(x, 0.9, 0.85), V(x, 0.9 + JH, 0)];
  const segs = 20;
  for (let i = 0; i <= segs; i++) {
    const x0 = A / 2 + (JL * i) / segs, x1 = A / 2 + (JL * (i + 1)) / segs;
    const [p, q, r] = jb(x0);
    top.add(p, q, 0.06); top.add(p, r, 0.06); top.add(q, r, 0.06);
    if (i < segs) { const [p1, q1, r1] = jb(x1); top.add(p, p1, 0.15); top.add(q, q1, 0.15); top.add(r, r1, 0.12); top.add(p, r1, 0.05); top.add(q, r1, 0.05); top.add(p, q1, 0.04); }
  }
  // counter-jib along -x
  const CL = 15;
  for (let i = 0; i <= 5; i++) { const x = -A / 2 - (CL * i) / 5; top.add(V(x, 0.9, -1.1), V(x, 0.9, 1.1), 0.1); if (i < 5) { const x1 = -A / 2 - (CL * (i + 1)) / 5; top.add(V(x, 0.9, -1.1), V(x1, 0.9, -1.1), 0.18); top.add(V(x, 0.9, 1.1), V(x1, 0.9, 1.1), 0.18); top.add(V(x, 0.9, -1.1), V(x1, 0.9, 1.1), 0.06); } }
  // railings on counter-jib
  for (const z of [-1.1, 1.1]) top.add(V(-A / 2, 1.9, z), V(-A / 2 - CL, 1.9, z), 0.04);
  // pendants (tie bars) from the cathead apex
  top.add(apex, V(A / 2 + JL * 0.42, 0.9 + JH, 0), 0.07);
  top.add(apex, V(A / 2 + JL * 0.82, 0.9 + JH, 0), 0.07);
  top.add(apex, V(-A / 2 - CL, 0.9, -1.1), 0.07);
  top.add(apex, V(-A / 2 - CL, 0.9, 1.1), 0.07);
  slew.add(top.build(mCrane));
  // walkway deck on counter-jib, hoist winch and counterweights
  box(CL, 0.06, 2.2, mScaff, -A / 2 - CL / 2, 0.95, 0, slew);
  box(2.2, 1.2, 1.6, mDark, -6, 1.6, 0, slew);
  for (let i = 0; i < 4; i++) box(0.75, 3.2, 2.4, mConcDark, -A / 2 - CL + 0.6 + i * 0.8, -0.7, 0, slew);

  // trolley, ropes, hook block and load
  const trolley = new THREE.Group(); slew.add(trolley);
  box(1.4, 0.5, 2.0, mDark, 0, 0.6, 0, trolley);
  const ropeGeo = new THREE.CylinderGeometry(0.03, 0.03, 1, 6);
  const ropes = [-0.35, 0.35].map((z) => { const r = new THREE.Mesh(ropeGeo, mCable); r.position.z = z; r.castShadow = true; trolley.add(r); return r; });
  const hook = new THREE.Group(); trolley.add(hook);
  box(0.9, 1.1, 0.5, mYellow, 0, 0, 0, hook);
  const hk = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 8, 18, Math.PI * 1.5), mSteel); hk.position.y = -0.85; hk.castShadow = true; hook.add(hk);
  const load = new THREE.Group(); load.position.y = -4.2; hook.add(load);
  for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) {
    const g = new THREE.Group(); g.position.set(0, k * 0.42, (i - 1) * 0.36);
    box(8, 0.04, 0.3, mPrimer, 0, 0.02, 0, g); box(8, 0.04, 0.3, mPrimer, 0, 0.38, 0, g); box(8, 0.36, 0.03, mPrimer, 0, 0.2, 0, g);
    load.add(g);
  }
  const slings = new Beams();
  for (const x of [-3, 3]) for (const z of [-0.5, 0.5]) slings.add(V(0, 3.3, 0), V(x, 0.85, z), 0.04);
  load.add(slings.build(new THREE.MeshStandardMaterial({ color: 0xd9a21f, roughness: 0.7 }), true));

  const agents = createAgents(scene, host, cab, hud.log ?? null);

  // ---------- animation ----------
  const target = new THREE.Vector3(-4, 22.5, -6);
  const camBase = new THREE.Vector3(-30, 12, 96);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', () => { pointer.tx = 0; pointer.ty = 0; });

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w / h > 1.6 ? 31 : w / h > 1.3 ? 34 : 38; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(host); resize();

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = performance.now();
  let t = 14, running = false, raf = 0, frames = 0;
  let sway = 0, swayV = 0, lastSlew = 0;

  // If this device cannot keep the scene smooth, stop it and show the still picture instead.
  let probeTime = 0, probeFrames = 0, gaveUp = false;
  const keepGoing = /[?&]full3d\b/.test(location.search); // for making the still picture
  function giveUp() {
    gaveUp = true; stop(); io.disconnect();
    renderer.dispose(); renderer.domElement.remove();
    host.querySelector('.agents')?.remove();
    host.classList.remove('live'); host.classList.add('static');
  }
  function frame() {
    const now = performance.now(); const rawDt = (now - last) / 1000; const dt = Math.min(rawDt, 0.05); last = now;
    if (running && rawDt < 1) { probeTime += rawDt; probeFrames++; }
    if (!gaveUp && !keepGoing && probeTime > 4 && probeFrames / probeTime < 18) { giveUp(); return; }
    if (!reduce) t += dt;
    // lift cycle: slew between the stack and the top floor, trolley in and out, hoist up and down
    const slewA = -0.35 + 0.55 * Math.sin(t * 0.09);
    const radius = 24 + 10 * Math.sin(t * 0.13 + 0.6);
    const drop = 11 + 5 * Math.sin(t * 0.11 + 1.3);
    slew.rotation.y = slewA;
    // pendulum sway driven by slewing acceleration
    const w = (slewA - lastSlew) / Math.max(dt, 1e-3); lastSlew = slewA;
    swayV += (-sway * 1.6 - swayV * 0.6 - w * 0.9) * dt; sway += swayV * dt;
    trolley.position.set(A / 2 + radius, 0, 0);
    hook.position.y = -drop; hook.rotation.x = sway * 0.6; load.rotation.y = Math.sin(t * 0.3) * 0.15;
    ropes.forEach((r) => { r.scale.y = drop - 0.5; r.position.y = -(drop - 0.5) / 2 + 0.35; });

    pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05;
    const orbit = reduce ? 0 : Math.sin(t * 0.05) * 0.08;
    const cx = camBase.x * Math.cos(orbit) - camBase.z * Math.sin(orbit);
    const cz = camBase.x * Math.sin(orbit) + camBase.z * Math.cos(orbit);
    camera.position.set(cx + pointer.x * 6, camBase.y - pointer.y * 3, cz);
    camera.lookAt(target);
    const wind = 11 + 2 * Math.sin(t * 0.4) + Math.sin(t * 1.7);
    agents.update(t, reduce ? 0 : dt, camera, { radius, wind, hook: H - drop });
    renderer.render(scene, camera);

    if (running && !reduce && !gaveUp) raf = requestAnimationFrame(frame);
  }

  const start = () => { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: '100px' });
  io.observe(host);
  let inView = false;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : inView && start()));
  frame(); // first frame right away
  return { stop };
}
