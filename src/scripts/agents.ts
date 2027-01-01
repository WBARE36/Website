// AI agents on the construction site: robots and drones that move around,
// talk to each other and hand tasks along. Speech is drawn as HTML bubbles
// projected from 3D, with a red link between the speaker and the listener.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

type Id = 'coordinator' | 'logistics' | 'safety' | 'inspector' | 'crane' | 'engineer' | 'supervisor' | 'crew' | 'planner' | 'manager';
const HUMANS: Id[] = ['engineer', 'supervisor', 'planner', 'manager'];
const OFFSITE: Id[] = ['planner', 'manager'];
const AGENTS: Id[] = ['logistics', 'safety', 'inspector', 'crane'];
type Line = { from: Id; to: Id; text: string | ((live: Live) => string) };
export type Live = { radius: number; wind: number; hook: number };

const META: Record<Id, { role: string; model: string; eye: number; css: string }> = {
  coordinator: { role: 'Coordinator', model: 'Claude',   eye: 0xff4d5a, css: '#ca2230' },
  logistics: { role: 'Logistics', model: 'GPT',      eye: 0xffb020, css: '#d88a00' },
  safety:    { role: 'Safety',    model: 'Gemini',   eye: 0x3fd1ff, css: '#1c8fbf' },
  inspector: { role: 'Inspector', model: 'Llama',    eye: 0x7dff9a, css: '#1f9d4c' },
  crane:     { role: 'Crane',     model: 'Mistral',  eye: 0xffffff, css: '#191b20' },
  engineer:  { role: 'Site engineer', model: '', eye: 0, css: '#0f766e' },
  planner:   { role: 'Planner', model: '', eye: 0, css: '#b45309' },
  manager:   { role: 'Manager', model: '', eye: 0, css: '#334155' },
  crew:      { role: 'Crew', model: '', eye: 0, css: '#e07a10' },
  supervisor: { role: 'Supervisor', model: '', eye: 0, css: '#6d28d9' },
};

const SCRIPT: Line[] = [
  { from: 'inspector', to: 'coordinator', text: 'Level 6 rebar scanned. Column C3 is two bars short.' },
  { from: 'coordinator', to: 'engineer', text: 'Quality issue on column C3: two bars short. Can you approve a fix?' },
  { from: 'engineer', to: 'coordinator', text: 'Approved. Add two 16 mm bars before the pour.' },
  { from: 'coordinator', to: 'logistics', text: 'Order two 16 mm bars for column C3.' },
  { from: 'logistics', to: 'coordinator', text: 'Ordered. Delivery at 08:00 tomorrow, so the pour slips a day.' },
  { from: 'coordinator', to: 'planner', text: 'The level 6 pour moves from Thursday to Friday. Please confirm the programme.' },
  { from: 'planner', to: 'coordinator', text: 'Confirmed. Programme updated and crane time moved.' },
  { from: 'coordinator', to: 'manager', text: 'The extra bars and the one-day shift add a small cost. Do you approve?' },
  { from: 'manager', to: 'coordinator', text: 'Approved. Log it against the level 6 package.' },
  { from: 'safety', to: 'coordinator', text: 'Edge rail is missing on the east side of the roof deck.' },
  { from: 'coordinator', to: 'supervisor', text: 'Safety alert on the roof deck, east edge. Please check it now.' },
  { from: 'supervisor', to: 'crew', text: 'Stay off the east edge of the deck until the rail is fixed.' },
  { from: 'crew', to: 'supervisor', text: 'Understood. We are moving to the west side.' },
  { from: 'supervisor', to: 'coordinator', text: 'Rail fixed and checked. The east edge is open again.' },
  { from: 'crane', to: 'coordinator', text: (l) => `Lift 3 of 5 under way: 4.8 t at ${l.radius.toFixed(1)} m, wind ${l.wind.toFixed(0)} km/h.` },
  { from: 'coordinator', to: 'crane', text: 'Noted. After this lift, take the formwork panels to the deck.' },
];

const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, metalness: 0.35, roughness: 0.28 });
const dark = new THREE.MeshStandardMaterial({ color: 0x17191d, metalness: 0.5, roughness: 0.3 });
const steel = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.9, roughness: 0.3 });

function glow(color: number) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 2.2, roughness: 0.4 });
}
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, p: [number, number, number], parent: THREE.Object3D) {
  const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.castShadow = true; parent.add(m); return m;
}

function rbox(w: number, h: number, d: number, r = 0.12) { return new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)); }
function toy(color: number) { return new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.05 }); }

// screen face with two pixel eyes that blink and a pixel mouth that talks
function face(parent: THREE.Object3D, eyeMat: THREE.Material, z: number, w: number, h: number) {
  const f = new THREE.Group(); f.position.z = z; parent.add(f);
  mesh(rbox(w, h, 0.08, 0.08), dark, [0, 0, 0], f);
  const eyeL = mesh(new THREE.BoxGeometry(0.13, 0.17, 0.04), eyeMat, [-w * 0.2, h * 0.08, 0.05], f);
  const eyeR = mesh(new THREE.BoxGeometry(0.13, 0.17, 0.04), eyeMat, [w * 0.2, h * 0.08, 0.05], f);
  const mouth = mesh(new THREE.BoxGeometry(w * 0.3, 0.05, 0.04), eyeMat, [0, -h * 0.24, 0.05], f);
  [eyeL, eyeR, mouth].forEach((m) => (m.castShadow = false));
  return { eyeL, eyeR, mouth };
}

function robot(eye: number, shell: number) {
  const g = new THREE.Group();
  const eyeMat = glow(eye), body = toy(shell), hat = toy(0xf2b632);
  // tracked base
  for (const x of [-0.42, 0.42]) {
    mesh(rbox(0.28, 0.36, 1.0, 0.14), dark, [x, 0.18, 0], g);
    for (const z of [-0.32, 0, 0.32]) mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 12), steel, [x, 0.18, z], g).rotation.z = Math.PI / 2;
  }
  mesh(rbox(0.9, 0.16, 0.8, 0.05), dark, [0, 0.42, 0], g);
  // torso with a little chest light
  mesh(rbox(0.86, 0.7, 0.66, 0.16), body, [0, 0.86, 0], g);
  const chest = mesh(rbox(0.22, 0.1, 0.04, 0.03), eyeMat, [0, 0.92, 0.34], g); chest.castShadow = false;
  const armL = new THREE.Group(); armL.position.set(-0.52, 1.08, 0); g.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.52, 1.08, 0); g.add(armR);
  mesh(rbox(0.18, 0.5, 0.18, 0.08), body, [0, -0.22, 0], armL);
  mesh(rbox(0.18, 0.5, 0.18, 0.08), body, [0, -0.22, 0], armR);
  mesh(new THREE.BoxGeometry(0.22, 0.12, 0.22), dark, [0, -0.5, 0], armR);
  // head on a short neck
  mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 12), steel, [0, 1.27, 0], g);
  const head = new THREE.Group(); head.position.y = 1.72; g.add(head);
  mesh(rbox(1.15, 0.82, 0.86, 0.22), body, [0, 0, 0], head);
  const fx = face(head, eyeMat, 0.43, 0.86, 0.56);
  for (const x of [-0.6, 0.6]) mesh(rbox(0.1, 0.3, 0.3, 0.05), dark, [x, 0, 0], head); // ear bolts
  // hard hat
  mesh(new THREE.SphereGeometry(0.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), hat, [0, 0.38, -0.02], head).scale.set(1.12, 0.7, 0.98);
  mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.05, 28), hat, [0, 0.4, 0.06], head).scale.set(1, 1, 0.92);
  mesh(new THREE.BoxGeometry(0.08, 0.1, 0.9), hat, [0, 0.62, -0.02], head);
  // antenna
  mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.35), dark, [0.34, 0.72, -0.1], head);
  const tip = mesh(new THREE.SphereGeometry(0.06, 10, 8), eyeMat, [0.34, 0.92, -0.1], head); tip.castShadow = false;
  g.scale.setScalar(2.1);
  return { g, head, eyeMat, armL, armR, face: fx, top: 2.75 * 2.1 };
}

function drone(eye: number, shell: number) {
  const g = new THREE.Group();
  const eyeMat = glow(eye), body = toy(shell);
  mesh(rbox(1.2, 0.6, 1.0, 0.2), body, [0, 0, 0], g);
  const fx = face(g, eyeMat, 0.5, 0.8, 0.4);
  mesh(new THREE.SphereGeometry(0.14, 12, 10), dark, [0, -0.36, 0.25], g); // camera gimbal
  const rotors: THREE.Mesh[] = [];
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    mesh(rbox(0.9, 0.1, 0.14, 0.04), dark, [x * 0.55, 0.12, z * 0.5], g).rotation.y = Math.atan2(-z, x) * 0.5;
    mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14), dark, [x * 0.95, 0.2, z * 0.85], g);
    const r = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.015, 24), new THREE.MeshStandardMaterial({ color: 0x222222, transparent: true, opacity: 0.3 }), [x * 0.95, 0.28, z * 0.85], g);
    r.castShadow = false; rotors.push(r);
  }
  const tip = mesh(new THREE.SphereGeometry(0.07, 10, 8), eyeMat, [0, 0.36, -0.3], g); tip.castShadow = false;
  g.scale.setScalar(2.4);
  return { g, eyeMat, rotors, face: fx, top: 1.2 };
}

// a site person: hard hat, hi-vis vest, tablet
function person(vestColor: number, hatColor: number, office = false) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xc08a64, roughness: 0.7 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x2f3542, roughness: 0.8 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x3d4a5c, roughness: 0.8 });
  const vest = new THREE.MeshStandardMaterial({ color: vestColor, roughness: 0.55, emissive: vestColor, emissiveIntensity: 0.15 });
  const stripe = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, metalness: 0.6, roughness: 0.25 });
  const hat = new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.35 });
  const legL = new THREE.Group(); legL.position.set(-0.16, 0.9, 0); g.add(legL);
  const legR = new THREE.Group(); legR.position.set(0.16, 0.9, 0); g.add(legR);
  mesh(rbox(0.24, 0.9, 0.26, 0.08), pants, [0, -0.45, 0], legL); mesh(rbox(0.26, 0.14, 0.36, 0.05), dark, [0, -0.86, 0.05], legL);
  mesh(rbox(0.24, 0.9, 0.26, 0.08), pants, [0, -0.45, 0], legR); mesh(rbox(0.26, 0.14, 0.36, 0.05), dark, [0, -0.86, 0.05], legR);
  mesh(rbox(0.62, 0.78, 0.34, 0.12), shirt, [0, 1.3, 0], g);
  if (!office) {
    mesh(rbox(0.66, 0.6, 0.38, 0.12), vest, [0, 1.36, 0], g);
    for (const y of [1.2, 1.44]) mesh(new THREE.BoxGeometry(0.68, 0.05, 0.4), stripe, [0, y, 0], g);
  } else mesh(rbox(0.66, 0.8, 0.38, 0.12), vest, [0, 1.3, 0], g); // office jacket
  const armL = new THREE.Group(); armL.position.set(-0.4, 1.62, 0); g.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.4, 1.62, 0); g.add(armR);
  mesh(rbox(0.17, 0.72, 0.18, 0.07), shirt, [0, -0.34, 0], armL); mesh(new THREE.SphereGeometry(0.09, 10, 8), skin, [0, -0.74, 0], armL);
  mesh(rbox(0.17, 0.72, 0.18, 0.07), shirt, [0, -0.34, 0], armR); mesh(new THREE.SphereGeometry(0.09, 10, 8), skin, [0, -0.74, 0], armR);
  const tablet = mesh(rbox(0.36, 0.26, 0.03, 0.02), dark, [0, -0.78, 0.12], armR); tablet.rotation.x = -0.6;
  const screen = mesh(new THREE.PlaneGeometry(0.3, 0.2), new THREE.MeshStandardMaterial({ color: 0x9fd3ff, emissive: 0x3a7bd5, emissiveIntensity: 0.6 }), [0, -0.78, 0.14], armR); screen.rotation.x = -0.6; screen.castShadow = false;
  const head = new THREE.Group(); head.position.y = 1.98; g.add(head);
  mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.14, 10), skin, [0, -0.2, 0], head);
  mesh(new THREE.SphereGeometry(0.23, 18, 14), skin, [0, 0, 0], head).scale.set(0.95, 1.08, 1);
  if (!office) {
    mesh(new THREE.SphereGeometry(0.27, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), hat, [0, 0.08, 0], head).scale.set(1, 0.85, 1.05);
    mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 24), hat, [0, 0.08, 0.05], head);
  } else mesh(new THREE.SphereGeometry(0.245, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.2), new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.9 }), [0, 0.03, -0.02], head); // hair
  g.scale.setScalar(2.45);
  return { g, head, armL, armR, legL, legR, top: 2.5 * 2.45 };
}

export function createAgents(scene: THREE.Scene, host: HTMLElement, craneCab: THREE.Object3D, log: HTMLElement | null) {
  // ---------- 3D agents ----------
  const coordinator = robot(0xff8a8a, 0xc8323a);
  const logistics = robot(0xffb020, 0xf1efe9);
  const safety = drone(0x7fe3ff, 0x2a2d33);
  const inspector = drone(0x7dff9a, 0xf1efe9);
  const engineer = person(0xff8a00, 0xffffff);
  const supervisor = person(0xd7f000, 0xf2b632);
  // off site, in the head office: no hard hats
  const plannerP = person(0x2f5d8a, 0x2a1d14, true);
  const manager = person(0x2b2f36, 0x141414, true);
  // the crew, up on the roof deck (drawn smaller so they fit the storey)
  const wood = new THREE.MeshStandardMaterial({ color: 0xc9a368, roughness: 0.8 });
  const carrier = person(0xff6a00, 0xf2b632);
  mesh(new THREE.BoxGeometry(0.12, 0.08, 2.6), wood, [0, -0.78, 0.1], carrier.armR);
  const hammerer = person(0xff6a00, 0xffffff);
  const hammer = new THREE.Group(); hammer.position.set(0, -0.8, 0.08); hammerer.armR.add(hammer);
  mesh(new THREE.BoxGeometry(0.05, 0.05, 0.42), wood, [0, 0, 0.18], hammer); mesh(new THREE.BoxGeometry(0.1, 0.1, 0.22), steel, [0, 0, 0.38], hammer).rotation.y = Math.PI / 2;
  for (const c of [carrier, hammerer]) c.g.scale.setScalar(1.55);
  carrier.top = 2.5 * 1.55;
  hammerer.g.position.set(-6, 21.9, 5.5); hammerer.g.rotation.y = 0.3;
  scene.add(plannerP.g, manager.g, carrier.g, hammerer.g);
  scene.add(coordinator.g, logistics.g, safety.g, inspector.g, engineer.g, supervisor.g);

  // crane agent: a glowing beacon on the cab
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), glow(0xff4d5a));
  beacon.position.set(0, 1.35, 0); craneCab.add(beacon);

  const walk = {
    coordinator: [new THREE.Vector3(1, 0.3, 17), new THREE.Vector3(5, 0.3, 16), new THREE.Vector3(2, 0.3, 14.5)],
    logistics: [new THREE.Vector3(-24, 0.3, 14), new THREE.Vector3(-20, 0.3, 2), new THREE.Vector3(-23, 0.3, 8)],
    engineer: [new THREE.Vector3(21, 0.3, 20.5), new THREE.Vector3(13, 0.3, 21.5)],
    supervisor: [new THREE.Vector3(-14, 0.3, 24), new THREE.Vector3(-11, 0.3, 25.5), new THREE.Vector3(-12.5, 0.3, 22.5)],
    carrier: [new THREE.Vector3(1.5, 21.6, 5.5), new THREE.Vector3(10, 21.6, 5)],
    planner: [new THREE.Vector3(-42.5, 0.42, 11.8), new THREE.Vector3(-41.6, 0.42, 12.8)],
    manager: [new THREE.Vector3(-34.8, 0.42, 12.2), new THREE.Vector3(-35.8, 0.42, 13.4)],
  };
  type Walker = { id: Id; r: any; path: THREE.Vector3[]; i: number; p: THREE.Vector3; wait: number; phase: number; speed: number; human?: boolean; carry?: boolean; quiet?: boolean };
  const walkers: Walker[] = [
    { id: 'coordinator', r: coordinator, path: walk.coordinator, i: 0, p: walk.coordinator[0].clone(), wait: 0, phase: 0, speed: 2.2 },
    { id: 'logistics', r: logistics, path: walk.logistics, i: 0, p: walk.logistics[0].clone(), wait: 1.5, phase: 1.3, speed: 2.2 },
    { id: 'engineer', r: engineer, path: walk.engineer, i: 0, p: walk.engineer[0].clone(), wait: 3, phase: 0.7, speed: 1.1, human: true },
    { id: 'supervisor', r: supervisor, path: walk.supervisor, i: 0, p: walk.supervisor[0].clone(), wait: 1, phase: 2.1, speed: 1.4, human: true },
    { id: 'crew', r: carrier, path: walk.carrier, i: 0, p: walk.carrier[0].clone(), wait: 0.5, phase: 0.2, speed: 0.9, human: true, carry: true },
    { id: 'planner', r: plannerP, path: walk.planner, i: 0, p: walk.planner[0].clone(), wait: 4, phase: 1.5, speed: 0.5, human: true },
    { id: 'manager', r: manager, path: walk.manager, i: 0, p: walk.manager[0].clone(), wait: 6, phase: 2.5, speed: 0.5, human: true },
  ];

  // ---------- HTML overlay ----------
  const layer = document.createElement('div'); layer.className = 'agents'; layer.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.classList.add('links');
  const link = document.createElementNS('http://www.w3.org/2000/svg', 'path'); link.classList.add('link');
  const packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); packet.setAttribute('r', '3.5'); packet.classList.add('packet');
  const net: { a: Id; b: Id; el: SVGPathElement }[] = [];
  for (const a of [...AGENTS, ...HUMANS]) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    el.classList.add('net', HUMANS.includes(a) ? 'to-human' : 'to-agent');
    if (OFFSITE.includes(a)) el.classList.add('offsite');
    svg.append(el); net.push({ a, b: 'coordinator', el });
  }
  svg.append(link, packet); layer.append(svg);
  const tags = {} as Record<Id, HTMLElement>;
  (Object.keys(META) as Id[]).forEach((id) => {
    const el = document.createElement('div'); el.className = 'atag';
    el.className = HUMANS.includes(id) || id === 'crew' ? 'atag human' : id === 'coordinator' ? 'atag coord' : 'atag';
    el.innerHTML = `<i style="background:${META[id].css}"></i>${META[id].role}${META[id].model ? `<b>${META[id].model}</b>` : ''}`;
    layer.append(el); tags[id] = el;
  });
  const zones = [
    { text: 'On site', at: new THREE.Vector3(6, 0.3, 29) },
    { text: 'Off site', at: new THREE.Vector3(-38.75, 8.6, 15.3) },
  ].map((z) => { const el = document.createElement('div'); el.className = 'zone'; el.textContent = z.text; layer.append(el); return { ...z, el }; });
  const bubble = document.createElement('div'); bubble.className = 'abubble'; layer.append(bubble);
  host.append(layer);

  const anchor: Record<Id, () => THREE.Vector3> = {
    coordinator: () => coordinator.g.position.clone().add(new THREE.Vector3(0, coordinator.top, 0)),
    planner: () => plannerP.g.position.clone().add(new THREE.Vector3(0, plannerP.top, 0)),
    logistics: () => logistics.g.position.clone().add(new THREE.Vector3(0, logistics.top, 0)),
    safety: () => safety.g.position.clone().add(new THREE.Vector3(0, 2.2, 0)),
    inspector: () => inspector.g.position.clone().add(new THREE.Vector3(0, 2.2, 0)),
    crane: () => craneCab.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 2.6, 0)),
    engineer: () => engineer.g.position.clone().add(new THREE.Vector3(0, engineer.top, 0)),
    crew: () => carrier.g.position.clone().add(new THREE.Vector3(0, carrier.top, 0)),
    manager: () => manager.g.position.clone().add(new THREE.Vector3(0, manager.top, 0)),
    supervisor: () => supervisor.g.position.clone().add(new THREE.Vector3(0, supervisor.top, 0)),
  };
  const bodies: Partial<Record<Id, { eyeMat: THREE.MeshStandardMaterial; face: { eyeL: THREE.Mesh; eyeR: THREE.Mesh; mouth: THREE.Mesh } }>> = { coordinator, logistics, safety, inspector };

  let line = -1, lineT = 0, typed = 0;
  const LINE_TIME = 4.6;
  const history: { id: Id; text: string }[] = [];
  const v = new THREE.Vector3();
  const toScreen = (p: THREE.Vector3, cam: THREE.Camera) => {
    v.copy(p).project(cam);
    return { x: (v.x * 0.5 + 0.5) * host.clientWidth, y: (-v.y * 0.5 + 0.5) * host.clientHeight, behind: v.z > 1 };
  };
  let current = '';

  function next(live: Live) {
    line = (line + 1) % SCRIPT.length; lineT = 0; typed = 0;
    const L = SCRIPT[line];
    current = typeof L.text === 'function' ? L.text(live) : L.text;
    const m = META[L.from];
    bubble.innerHTML = `<span class="who"><i style="background:${m.css}"></i>${m.role} → ${META[L.to].role}</span><span class="say"></span>`;
    bubble.classList.remove('show'); void bubble.offsetWidth; bubble.classList.add('show');
    link.style.stroke = m.css; packet.style.fill = m.css;
    history.push({ id: L.from, text: current }); if (history.length > 3) history.shift();
    if (log) log.innerHTML = history.map((h, k) => `<li class="${k === history.length - 1 ? 'new' : ''}"><i style="background:${META[h.id].css}"></i><b>${META[h.id].role}</b> ${h.text}</li>`).join('');
  }

  function update(t: number, dt: number, cam: THREE.Camera, live: Live) {
    // walkers
    for (const w of walkers) {
      const target = w.path[(w.i + 1) % w.path.length];
      const speaking = !w.quiet && line >= 0 && (SCRIPT[line].from === w.id || SCRIPT[line].to === w.id);
      if (w.wait > 0 || speaking) { w.wait -= dt; }
      else {
        const d = target.clone().sub(w.p); const len = d.length();
        if (len < 0.2) { w.i = (w.i + 1) % w.path.length; w.wait = 1.2 + Math.random() * 1.5; }
        else { w.p.add(d.multiplyScalar(Math.min(1, (w.speed * dt) / len))); w.r.g.rotation.y = THREE.MathUtils.lerp(w.r.g.rotation.y, Math.atan2(target.x - w.p.x, target.z - w.p.z), 0.12); }
      }
      const moving = w.wait <= 0 && !speaking;
      const s = moving ? Math.sin(t * 9 + w.phase) : 0;
      if (w.human) {
        const st = Math.sin(t * 6 + w.phase);
        w.r.legL.rotation.x = moving ? st * 0.45 : 0; w.r.legR.rotation.x = moving ? -st * 0.45 : 0;
        w.r.armL.rotation.x = moving ? -st * 0.35 : 0;
        w.r.armR.rotation.x = w.carry ? -1.0 : speaking ? -1.1 : (moving ? st * 0.2 : -0.9); // tablet up while reviewing
        if (w.carry) w.r.armL.rotation.x = -1.0;
      } else {
        w.r.armL.rotation.x = moving ? s * 0.25 : 0;
        w.r.armR.rotation.x = speaking ? -1.9 + Math.sin(t * 6) * 0.35 : (moving ? -s * 0.25 : 0);
        w.r.armR.rotation.z = speaking ? 0.35 : 0;
      }
      w.r.g.position.set(w.p.x, w.p.y + (moving ? Math.abs(s) * 0.05 : 0), w.p.z);
      w.r.head.rotation.z = speaking ? Math.sin(t * 2.2) * 0.08 : Math.sin(t * 0.7 + w.phase) * 0.03;
      w.r.head.rotation.y = speaking ? Math.sin(t * 1.6) * 0.25 : 0;
    }
    // the crew member at the wall keeps hammering
    hammerer.armR.rotation.x = -1.2 + Math.abs(Math.sin(t * 5)) * 0.9;
    hammerer.head.rotation.x = 0.25;
    // drones
    safety.g.position.set(Math.cos(t * 0.22) * 20, 30 + Math.sin(t * 0.9) * 0.6, Math.sin(t * 0.22) * 16);
    safety.g.rotation.y = -t * 0.22 + Math.PI;
    inspector.g.position.set(6 + Math.cos(t * 0.35) * 6, 25.5 + Math.sin(t * 1.3) * 0.4, Math.sin(t * 0.35) * 6);
    inspector.g.rotation.y = -t * 0.35;
    for (const d of [safety, inspector]) d.rotors.forEach((r, k) => (r.rotation.y += dt * (40 + k)));
    beacon.scale.setScalar(1 + 0.25 * Math.sin(t * 6));
    // blink every few seconds, mouth flickers while talking
    const blink = (t % 3.7) < 0.12 ? 0.12 : 1;
    (Object.keys(bodies) as Id[]).forEach((id) => {
      const f = bodies[id]!.face; f.eyeL.scale.y = f.eyeR.scale.y = blink;
      const talking = line >= 0 && SCRIPT[line].from === id && typed < current.length;
      f.mouth.scale.set(talking ? 0.6 + 0.6 * Math.abs(Math.sin(t * 18)) : 1, talking ? 2.2 : 1, 1);
    });

    // conversation
    lineT += dt;
    if (line < 0 || lineT > LINE_TIME) next(live);
    const L = SCRIPT[line];
    const n = Math.min(current.length, Math.floor(lineT * 38));
    if (n !== typed) { typed = n; (bubble.querySelector('.say') as HTMLElement).textContent = current.slice(0, n); }
    (Object.keys(bodies) as Id[]).forEach((id) => { const b = bodies[id]!; b.eyeMat.emissiveIntensity = id === L.from ? 3.5 + Math.sin(t * 12) : 1.6; });

    // project tags, bubble and link
    const W = host.clientWidth, H = host.clientHeight;
    (Object.keys(META) as Id[]).forEach((id) => {
      const s = toScreen(anchor[id](), cam);
      const tw = tags[id].offsetWidth, tx = Math.max(6, Math.min(W - tw - 6, s.x - tw / 2));
      tags[id].style.transform = `translate(${tx}px, ${s.y}px) translate(0, -100%)`;
      tags[id].classList.toggle('talk', id === L.from || id === L.to);
      tags[id].style.opacity = s.behind ? '0' : '';
    });
    zones.forEach((z) => { const s = toScreen(z.at, cam); const zw = z.el.offsetWidth; const zx = Math.max(6, Math.min(W - zw - 6, s.x - zw / 2)); z.el.style.transform = `translate(${zx}px, ${s.y}px) translate(0, -100%)`; });
    const hubS = toScreen(anchor.coordinator(), cam);
    net.forEach((n) => {
      const q = toScreen(anchor[n.a](), cam);
      n.el.setAttribute('d', `M${q.x.toFixed(1)} ${(q.y - 14).toFixed(1)} L${hubS.x.toFixed(1)} ${(hubS.y - 14).toFixed(1)}`);
      n.el.classList.toggle('hot', n.a === L.from || n.a === L.to);
    });
    const a = toScreen(anchor[L.from](), cam), b = toScreen(anchor[L.to](), cam);
    const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    const bx = Math.max(8, Math.min(W - bw - 8, a.x - bw / 2));
    const by = Math.max(8, Math.min(H - bh - 8, a.y - bh - 30));
    bubble.style.transform = `translate(${bx}px, ${by}px)`;
    const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 40;
    link.setAttribute('d', `M${a.x} ${a.y - 18} Q ${mx} ${my} ${b.x} ${b.y - 18}`);
    const k = (lineT * 0.7) % 1;
    const px = (1 - k) * (1 - k) * a.x + 2 * (1 - k) * k * mx + k * k * b.x;
    const py = (1 - k) * (1 - k) * (a.y - 18) + 2 * (1 - k) * k * my + k * k * (b.y - 18);
    packet.setAttribute('cx', String(px)); packet.setAttribute('cy', String(py));
  }

  return { update };
}
