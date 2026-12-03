/* The 3D cursor: the site's focal object. One fixed, transparent WebGL layer; the model glides between a pose
   per section as you scroll (1), leans towards the mouse with a springy lag and idles with a slow bob (2), and
   turns its tip to point at the call-to-action in view (4). Desktop renders real glass; phones get a lighter
   glass. Pauses when the tab is hidden; still poses for reduced motion; nothing interactive sits under it. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MOB = matchMedia('(max-width: 759px), (pointer: coarse)').matches;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const MODEL = document.documentElement.dataset.cursorModel || 'models/cursor.glb';

/* Poses. Each sits beside an element (`el`): side 'r' / 'l' puts it that far (ox, fraction of screen width) to the
   right / left of the element, otherwise at a fixed screen x; vertically it rides with the element's middle (+ oy),
   kept on screen. s = height as a fraction of screen height; rx/ry/rz = turn in degrees.
   `at` = the section whose arrival mid-screen brings the pose in; `aim` = what the tip points at meanwhile. */
const B = (w, x) => `.beat[data-word="${w}"]${x || ''}`;
const POSES = MOB ? [ /* phones: no room beside the text, so a small companion parked in the lower corner, re-posing per section */
  { at: '.hero', x: .8, fy: .86, s: .12, rx: 12, ry: -24, rz: 0, aim: '.hero .cta a' },
  { at: '#contact', x: .84, fy: .87, s: .1, rx: 8, ry: 28, rz: 0, aim: '#contact .nx' },
  { at: B('Design'), x: .84, fy: .87, s: .1, rx: 18, ry: -34, rz: 8 },
  { at: B('Websites'), x: .84, fy: .87, s: .1, rx: 6, ry: 40, rz: -6 },
  { at: B('Apps'), x: .84, fy: .87, s: .1, rx: 10, ry: -40, rz: 6 },
  { at: B('Launch'), x: .84, fy: .87, s: .1, rx: -10, ry: 20, rz: -22 },
  { at: B('Growth'), x: .84, fy: .87, s: .1, rx: 14, ry: -18, rz: 10 },
] : [
  { at: '.hero', el: '.hero .cta', x: .84, oy: .03, s: .3, rx: 10, ry: -28, rz: 0, aim: '.hero .cta a' },
  { at: '#contact', el: '#contact .cf', side: 'r', ox: .14, oy: 0, s: .3, rx: 6, ry: 24, rz: 0, aim: '#contact .nx' },
  { at: B('Design'), el: B('Design', ' .copy'), side: 'l', ox: .16, oy: .02, s: .3, rx: 16, ry: -36, rz: 6 },
  { at: B('Websites'), el: B('Websites', ' .copy'), side: 'r', ox: .2, oy: 0, s: .24, rx: 4, ry: 38, rz: -6 },
  { at: B('Apps'), el: B('Apps', ' .copy'), side: 'l', ox: .2, oy: 0, s: .24, rx: 10, ry: -38, rz: 6 },
  { at: B('Launch'), el: B('Launch', ' .copy'), side: 'r', ox: .2, oy: .02, s: .3, rx: -12, ry: 20, rz: -24 },
  { at: B('Growth'), el: B('Growth', ' .copy'), side: 'l', ox: .2, oy: .02, s: .3, rx: 14, ry: -18, rz: 10 },
];
/* where a pose wants to be on screen right now */
function spot(p) {
  if (p.fy != null) return [p.x, p.fy];
  const el = document.querySelector(p.el), vw = innerWidth, vh = innerHeight;
  if (!el) return [p.x || .5, .5];
  const r = el.getBoundingClientRect();
  let x = p.side === 'r' ? r.right / vw + p.ox : p.side === 'l' ? r.left / vw - p.ox : p.x;
  let y = (r.top + r.height / 2) / vh + (p.oy || 0);
  const m = p.s * .6;
  return [Math.min(1 - m * vh / vw, Math.max(m * vh / vw, x)), Math.min(1 - m, Math.max(m + .06, y))];
}

const D2R = Math.PI / 180;
const canvas = document.createElement('canvas');
canvas.className = 'cursor3d';
canvas.setAttribute('aria-hidden', 'true');
document.body.appendChild(canvas);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !MOB, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MOB ? 1.25 : 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
if ('transmissionResolutionScale' in renderer) renderer.transmissionResolutionScale = MOB ? .35 : .6;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(30, 1, .01, 100);
camera.position.set(0, 0, 10);
const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-3, 4, 6); scene.add(key);

/* hierarchy: poseGroup (scroll pose) -> tiltGroup (mouse + idle) -> aimGroup (pointing) -> model */
const poseGroup = new THREE.Group(), tiltGroup = new THREE.Group(), aimGroup = new THREE.Group();
poseGroup.add(tiltGroup); tiltGroup.add(aimGroup); scene.add(poseGroup);

let model = null, tipAngle = 0, modelH = 1, ready = false;
const draco = new DRACOLoader(); draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
const loader = new GLTFLoader(); loader.setDRACOLoader(draco);

function start() {
  loader.load(MODEL, (gltf) => {
    model = gltf.scene;
    model.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (m && m.transmission > 0 && MOB) { /* lighter glass on phones: no transmission pass */
        m.transmission = 0; m.transparent = true; m.opacity = .28; m.roughness = .05;
        if ('clearcoat' in m) m.clearcoat = 1; m.depthWrite = false; o.renderOrder = 2;
      }
      if (m) m.envMapIntensity = 1.1;
    });
    /* centre the model and find its tip: the highest point of the pointer silhouette */
    const box = new THREE.Box3().setFromObject(model), c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
    model.position.sub(c);
    modelH = size.y || 1;
    let tip = null;
    model.updateMatrixWorld(true);
    model.traverse((o) => {
      if (!o.isMesh || !o.geometry.attributes.position) return;
      const p = o.geometry.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); if (!tip || v.y > tip.y) tip = v.clone(); }
    });
    tipAngle = tip ? Math.atan2(tip.y, tip.x) : Math.PI * .66; /* screen angle of the tip, model at rest */
    aimGroup.add(model);
    ready = true;
    measure(); resize(); kick();
    canvas.classList.add('on');
  }, undefined, (e) => { console.warn('cursor3d: model failed to load', e); canvas.remove(); });
}

/* ---- layout: where each pose comes in (scroll positions), measured from the page ---- */
let anchors = [];
function measure() {
  const vh = innerHeight;
  anchors = POSES.map((p) => {
    const el = document.querySelector(p.at);
    if (!el) return null;
    const r = el.getBoundingClientRect(), top = r.top + scrollY;
    return { p, y: Math.max(0, top + Math.min(r.height, vh) * .5 - vh * .5) };
  }).filter(Boolean).sort((a, b) => a.y - b.y);
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}

/* screen fraction -> world point on the z=0 plane */
function toWorld(fx, fy) {
  const halfH = Math.tan(camera.fov * D2R / 2) * camera.position.z, halfW = halfH * camera.aspect;
  return new THREE.Vector3((fx * 2 - 1) * halfW, (1 - fy * 2) * halfH, 0);
}
const ease = (t) => t * t * (3 - 2 * t);
function poseAt(sy) {
  if (!anchors.length) return null;
  if (sy <= anchors[0].y) return { a: anchors[0].p, b: anchors[0].p, t: 0 };
  for (let i = 1; i < anchors.length; i++) {
    if (sy <= anchors[i].y) {
      const A = anchors[i - 1], B = anchors[i];
      const t = (sy - A.y) / Math.max(1, B.y - A.y);
      return { a: A.p, b: B.p, t: ease(Math.min(1, Math.max(0, (t - .15) / .7))) }; /* hold each pose a little, then glide */
    }
  }
  const L = anchors[anchors.length - 1].p; return { a: L, b: L, t: 0 };
}
const lerp = (a, b, t) => a + (b - a) * t;

/* ---- input ---- */
let mx = 0, my = 0, lastMove = -1e9;
if (FINE && !REDUCED) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; lastMove = performance.now(); kick(); }, { passive: true });
addEventListener('scroll', kick, { passive: true });
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); measure(); kick(); }, 150); });
new ResizeObserver(() => { measure(); }).observe(document.body);
document.addEventListener('visibilitychange', kick);

/* ---- springs ---- */
const S = { x: 0, y: 0, z: 0, s: 1, rx: 0, ry: 0, rz: 0, tx: 0, ty: 0, aim: 0 }, V = {};
Object.keys(S).forEach((k) => (V[k] = 0));
let first = true;
function spring(k, target, dt, stiff = 60, damp = 12) {
  if (first || REDUCED) { S[k] = target; V[k] = 0; return; }
  const a = (target - S[k]) * stiff - V[k] * damp;
  V[k] += a * dt; S[k] += V[k] * dt;
}

let raf = 0, last = 0;
function kick() { if (!raf && ready && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
function frame(now) {
  raf = 0;
  const dt = Math.min(.05, last ? (now - last) / 1000 : 1 / 60); last = now;
  const P = poseAt(scrollY);
  if (!P) return;
  const a = P.a, b = P.b, t = P.t;
  const pa = spot(a), pb = a === b ? pa : spot(b);
  const fx = lerp(pa[0], pb[0], t), fy = lerp(pa[1], pb[1], t), fs = lerp(a.s, b.s, t);
  const w = toWorld(fx, fy), halfH = Math.tan(camera.fov * D2R / 2) * camera.position.z;
  const scale = (fs * 2 * halfH) / modelH;
  spring('x', w.x, dt); spring('y', w.y, dt); spring('s', scale, dt);
  spring('rx', lerp(a.rx, b.rx, t) * D2R, dt); spring('ry', lerp(a.ry, b.ry, t) * D2R, dt); spring('rz', lerp(a.rz, b.rz, t) * D2R, dt);

  /* (2) lean towards the mouse, plus a slow idle bob */
  const tsec = now / 1000;
  const lean = FINE && !REDUCED ? 1 : 0;
  spring('tx', (my * .22 + Math.sin(tsec * .9) * .04) * lean, dt, 26, 7);
  spring('ty', (mx * .32 + Math.sin(tsec * .6) * .05) * lean, dt, 26, 7);

  /* (4) point the tip at the call-to-action in view (only while that pose dominates) */
  let aimTarget = 0;
  const ap = t < .5 ? a : b, near = 1 - Math.min(1, Math.abs(t - (t < .5 ? 0 : 1)) * 2.5);
  if (ap.aim && near > 0) {
    const el = document.querySelector(ap.aim);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const tx = (r.left + r.width / 2) / innerWidth, ty = (r.top + r.height / 2) / innerHeight;
        const dx = (tx - fx) * camera.aspect, dy = -(ty - fy);
        let want = Math.atan2(dy, dx) - tipAngle;
        want = Math.atan2(Math.sin(want), Math.cos(want));
        aimTarget = Math.max(-.9, Math.min(.9, want)) * near;
      }
    }
  }
  spring('aim', aimTarget, dt, 30, 9);

  poseGroup.position.set(S.x, S.y + (REDUCED ? 0 : Math.sin(tsec * 1.1) * halfH * .012), 0);
  poseGroup.scale.setScalar(S.s);
  poseGroup.rotation.set(S.rx, S.ry, S.rz);
  tiltGroup.rotation.set(S.tx, S.ty, 0);
  aimGroup.rotation.set(0, 0, S.aim);
  renderer.render(scene, camera);
  first = false;

  /* keep animating while springs settle, the mouse moved recently, or the idle bob is on */
  const busy = Object.keys(V).some((k) => Math.abs(V[k]) > 1e-4) || now - lastMove < 1500;
  if (!document.hidden && (busy || !REDUCED)) raf = requestAnimationFrame(frame);
}

/* load after the page has painted */
if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 }); else setTimeout(start, 400);
