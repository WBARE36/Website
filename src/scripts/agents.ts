// AI agents on the construction site: robots and drones that move around,
// talk to each other and hand tasks along. Speech is drawn as HTML bubbles
// projected from 3D, with a red link between the speaker and the listener.
import * as THREE from 'three';

type Id = 'planner' | 'logistics' | 'safety' | 'inspector' | 'crane';
type Line = { from: Id; to: Id; text: string | ((live: Live) => string) };
export type Live = { radius: number; wind: number; hook: number };

const META: Record<Id, { role: string; model: string; eye: number; css: string }> = {
  planner:   { role: 'Planner',   model: 'Claude',   eye: 0xff4d5a, css: '#ca2230' },
  logistics: { role: 'Logistics', model: 'GPT',      eye: 0xffb020, css: '#d88a00' },
  safety:    { role: 'Safety',    model: 'Gemini',   eye: 0x3fd1ff, css: '#1c8fbf' },
  inspector: { role: 'Inspector', model: 'Llama',    eye: 0x7dff9a, css: '#1f9d4c' },
  crane:     { role: 'Crane',     model: 'Mistral',  eye: 0xffffff, css: '#191b20' },
};

const SCRIPT: Line[] = [
  { from: 'planner', to: 'logistics', text: 'Level 6 pour is on Thursday. Are the steel beams on site?' },
  { from: 'logistics', to: 'planner', text: '24 beams delivered. Bundle 3 of 5 is going up now.' },
  { from: 'safety', to: 'crane', text: (l) => `Wind is ${l.wind.toFixed(0)} km/h. You are clear to lift.` },
  { from: 'crane', to: 'safety', text: (l) => `Copy. 4.8 t at ${l.radius.toFixed(1)} m radius, inside the load chart.` },
  { from: 'inspector', to: 'planner', text: 'Level 6 rebar scanned. Column C3 is two bars short.' },
  { from: 'planner', to: 'logistics', text: 'Order two 16 mm bars and hold the pour until Friday.' },
  { from: 'logistics', to: 'planner', text: 'Ordered. The supplier confirms delivery at 08:00.' },
  { from: 'safety', to: 'inspector', text: 'Edge rail looks open on the east side of level 5.' },
  { from: 'inspector', to: 'safety', text: 'Confirmed from the air. Site team alerted on Slack.' },
  { from: 'planner', to: 'crane', text: 'After this lift, take the formwork panels to level 6.' },
  { from: 'crane', to: 'planner', text: (l) => `Queued. Hook is at ${l.hook.toFixed(0)} m, landing in 40 s.` },
];

const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, metalness: 0.35, roughness: 0.28 });
const dark = new THREE.MeshStandardMaterial({ color: 0x17191d, metalness: 0.6, roughness: 0.25 });

function glow(color: number) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 2.2, roughness: 0.4 });
}
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, p: [number, number, number], parent: THREE.Object3D) {
  const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.castShadow = true; parent.add(m); return m;
}

function robot(eye: number) {
  const g = new THREE.Group();
  const eyeMat = glow(eye);
  const legL = mesh(new THREE.CapsuleGeometry(0.16, 0.6, 4, 8), dark, [-0.25, 0.45, 0], g);
  const legR = mesh(new THREE.CapsuleGeometry(0.16, 0.6, 4, 8), dark, [0.25, 0.45, 0], g);
  mesh(new THREE.CapsuleGeometry(0.5, 0.7, 6, 14), white, [0, 1.55, 0], g);
  mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 24), eyeMat, [0, 1.55, 0], g).rotation.x = Math.PI / 2;
  const armL = mesh(new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), white, [-0.68, 1.55, 0], g);
  const armR = mesh(new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), white, [0.68, 1.55, 0], g);
  const head = new THREE.Group(); head.position.y = 2.55; g.add(head);
  mesh(new THREE.SphereGeometry(0.42, 20, 16), white, [0, 0, 0], head).scale.set(1.15, 0.9, 1);
  mesh(new THREE.BoxGeometry(0.66, 0.24, 0.2), dark, [0, 0.02, 0.33], head);
  const eyes = mesh(new THREE.BoxGeometry(0.46, 0.07, 0.05), eyeMat, [0, 0.03, 0.44], head);
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35), dark, [0, 0.5, 0], head);
  mesh(new THREE.SphereGeometry(0.07, 10, 8), eyeMat, [0, 0.7, 0], head);
  g.scale.setScalar(2);
  return { g, head, eyes, eyeMat, legL, legR, armL, armR, top: 3.6 * 2 };
}

function drone(eye: number) {
  const g = new THREE.Group();
  const eyeMat = glow(eye);
  mesh(new THREE.SphereGeometry(0.5, 20, 14), white, [0, 0, 0], g).scale.set(1.3, 0.55, 1.3);
  const eyes = mesh(new THREE.BoxGeometry(0.5, 0.08, 0.06), eyeMat, [0, 0, 0.62], g);
  mesh(new THREE.SphereGeometry(0.18, 12, 10), dark, [0, -0.32, 0.3], g); // camera gimbal
  const rotors: THREE.Mesh[] = [];
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const arm = mesh(new THREE.BoxGeometry(1.2, 0.07, 0.1), dark, [x * 0.5, 0.05, z * 0.5], g);
    arm.rotation.y = Math.atan2(-z, x);
    mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.15), dark, [x * 0.95, 0.12, z * 0.95], g);
    const r = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.015, 24), new THREE.MeshStandardMaterial({ color: 0x222222, transparent: true, opacity: 0.35 }), [x * 0.95, 0.2, z * 0.95], g);
    r.castShadow = false; rotors.push(r);
  }
  mesh(new THREE.SphereGeometry(0.07, 10, 8), eyeMat, [0, 0.32, -0.3], g);
  g.scale.setScalar(2.4);
  return { g, eyes, eyeMat, rotors, top: 1.2 };
}

export function createAgents(scene: THREE.Scene, host: HTMLElement, craneCab: THREE.Object3D, log: HTMLElement | null) {
  // ---------- 3D agents ----------
  const planner = robot(META.planner.eye);
  const logistics = robot(META.logistics.eye);
  const safety = drone(META.safety.eye);
  const inspector = drone(META.inspector.eye);
  scene.add(planner.g, logistics.g, safety.g, inspector.g);

  // crane agent: a glowing beacon on the cab
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), glow(0xff4d5a));
  beacon.position.set(0, 1.35, 0); craneCab.add(beacon);

  const walk = {
    planner: [new THREE.Vector3(12, 0.3, 17), new THREE.Vector3(4, 0.3, 14), new THREE.Vector3(-6, 0.3, 14), new THREE.Vector3(6, 0.3, 18)],
    logistics: [new THREE.Vector3(-21, 0.3, 21), new THREE.Vector3(-16, 0.3, 4), new THREE.Vector3(-18, 0.3, 14)],
  };
  const walkers = [
    { r: planner, path: walk.planner, i: 0, p: walk.planner[0].clone(), wait: 0, phase: 0 },
    { r: logistics, path: walk.logistics, i: 0, p: walk.logistics[0].clone(), wait: 1.5, phase: 1.3 },
  ];

  // ---------- HTML overlay ----------
  const layer = document.createElement('div'); layer.className = 'agents'; layer.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.classList.add('links');
  const link = document.createElementNS('http://www.w3.org/2000/svg', 'path'); link.classList.add('link');
  const packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); packet.setAttribute('r', '3.5'); packet.classList.add('packet');
  svg.append(link, packet); layer.append(svg);
  const tags = {} as Record<Id, HTMLElement>;
  (Object.keys(META) as Id[]).forEach((id) => {
    const el = document.createElement('div'); el.className = 'atag';
    el.innerHTML = `<i style="background:${META[id].css}"></i>${META[id].role}<b>${META[id].model}</b>`;
    layer.append(el); tags[id] = el;
  });
  const bubble = document.createElement('div'); bubble.className = 'abubble'; layer.append(bubble);
  host.append(layer);

  const anchor: Record<Id, () => THREE.Vector3> = {
    planner: () => planner.g.position.clone().add(new THREE.Vector3(0, planner.top, 0)),
    logistics: () => logistics.g.position.clone().add(new THREE.Vector3(0, logistics.top, 0)),
    safety: () => safety.g.position.clone().add(new THREE.Vector3(0, 2.2, 0)),
    inspector: () => inspector.g.position.clone().add(new THREE.Vector3(0, 2.2, 0)),
    crane: () => craneCab.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 2.6, 0)),
  };
  const bodies: Partial<Record<Id, { eyeMat: THREE.MeshStandardMaterial }>> = { planner, logistics, safety, inspector };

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
      const speaking = line >= 0 && (SCRIPT[line].from === idOf(w.r) || SCRIPT[line].to === idOf(w.r));
      if (w.wait > 0 || speaking) { w.wait -= dt; }
      else {
        const d = target.clone().sub(w.p); const len = d.length();
        if (len < 0.2) { w.i = (w.i + 1) % w.path.length; w.wait = 1.2 + Math.random() * 1.5; }
        else { w.p.add(d.multiplyScalar(Math.min(1, (2.2 * dt) / len))); w.r.g.rotation.y = THREE.MathUtils.lerp(w.r.g.rotation.y, Math.atan2(target.x - w.p.x, target.z - w.p.z), 0.12); }
      }
      const moving = w.wait <= 0 && !speaking;
      const s = moving ? Math.sin(t * 7 + w.phase) : 0;
      w.r.legL.rotation.x = s * 0.5; w.r.legR.rotation.x = -s * 0.5;
      w.r.armL.rotation.x = -s * 0.4; w.r.armR.rotation.x = s * 0.4 + (speaking ? -0.5 + Math.sin(t * 5) * 0.25 : 0);
      w.r.g.position.set(w.p.x, w.p.y + (moving ? Math.abs(s) * 0.08 : 0), w.p.z);
      w.r.head.rotation.y = speaking ? Math.sin(t * 1.8) * 0.3 : 0;
    }
    // drones
    safety.g.position.set(Math.cos(t * 0.22) * 20, 30 + Math.sin(t * 0.9) * 0.6, Math.sin(t * 0.22) * 16);
    safety.g.rotation.y = -t * 0.22 + Math.PI;
    inspector.g.position.set(6 + Math.cos(t * 0.35) * 6, 25.5 + Math.sin(t * 1.3) * 0.4, Math.sin(t * 0.35) * 6);
    inspector.g.rotation.y = -t * 0.35;
    for (const d of [safety, inspector]) d.rotors.forEach((r, k) => (r.rotation.y += dt * (40 + k)));
    beacon.scale.setScalar(1 + 0.25 * Math.sin(t * 6));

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

  function idOf(r: unknown): Id { return r === planner ? 'planner' : 'logistics'; }
  return { update };
}
