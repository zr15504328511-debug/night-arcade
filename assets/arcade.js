import * as THREE from 'three';
import { GLTFLoader } from './vendor/addons/GLTFLoader.js';
import { MeshoptDecoder } from './vendor/addons/meshopt_decoder.module.js';
import { RoomEnvironment } from './vendor/addons/RoomEnvironment.js';

const $ = (s) => document.querySelector(s);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mod = (a, n) => ((a % n) + n) % n;

/* ---------------- renderer / scene ---------------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x120d16);
scene.fog = new THREE.Fog(0x120d16, 3.5, 9);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);

// lights: one warm key spot (casts the shadow), two neon rims
const key = new THREE.SpotLight(0xfff1dd, 28, 8, 0.55, 0.6, 1.6);
key.position.set(0.9, 2.6, 2.0);
key.target.position.set(0, 0.4, 0);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.bias = -0.0004;
key.shadow.radius = 6;
scene.add(key, key.target);
const rimL = new THREE.PointLight(0xff3bd0, 5, 4, 1.5); rimL.position.set(-1.2, 1.2, -0.6);
const rimR = new THREE.PointLight(0x3bc8ff, 5, 4, 1.5); rimR.position.set(1.3, 0.9, -0.5);
scene.add(rimL, rimR, new THREE.HemisphereLight(0x6a5a8a, 0x120d16, 0.6));

// floor: checker carpet fading into fog
const floorTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#241b2b' : '#1a1320'; g.fillRect(x * 32, y * 32, 32, 32); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 10); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
})();
const floor = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.1 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
scene.add(floor);

/* ---------------- cabinet rig ---------------- */
// pivot sits on the floor so the whole machine rocks around its base
const pivot = new THREE.Group(); scene.add(pivot);
const body = new THREE.Group(); pivot.add(body);
const MODEL_H = 0.49; // model origin is its centre; half height

// screen (canvas texture, tilted to match the model's bezel)
const SW = 640, SH = 528;
const scrCanvas = document.createElement('canvas'); scrCanvas.width = SW; scrCanvas.height = SH;
const scr = scrCanvas.getContext('2d');
const scrTex = new THREE.CanvasTexture(scrCanvas); scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = 8;
const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.372, 0.307), new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false }));
screen.position.set(0, 0.10 + MODEL_H + 0.001, 0.011);
screen.rotation.x = -0.255;
body.add(screen);
const glass = new THREE.Mesh(screen.geometry, new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.04, metalness: 1, transparent: true, opacity: 0.18, depthWrite: false }));
glass.position.copy(screen.position).add(new THREE.Vector3(0, 0.001, 0.004)); glass.rotation.copy(screen.rotation);
body.add(glass);

// marquee sign
const MW = 1024, MH = 300;
const mqCanvas = document.createElement('canvas'); mqCanvas.width = MW; mqCanvas.height = MH;
const mq = mqCanvas.getContext('2d');
const mqTex = new THREE.CanvasTexture(mqCanvas); mqTex.colorSpace = THREE.SRGBColorSpace;
const marquee = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.12), new THREE.MeshBasicMaterial({ map: mqTex, toneMapped: false }));
marquee.position.set(0, 0.395 + MODEL_H, 0.1135);
body.add(marquee);
const mqGlow = new THREE.PointLight(0xffe2b0, 1.2, 0.8, 2); mqGlow.position.set(0, 0.4 + MODEL_H, 0.3); body.add(mqGlow);
const scrGlow = new THREE.PointLight(0x9ad0ff, 0.8, 0.9, 2); scrGlow.position.set(0, 0.1 + MODEL_H, 0.35); body.add(scrGlow);

// slot-machine pull lever on the right flank
const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ea, metalness: 1, roughness: 0.16 });
const red = new THREE.MeshStandardMaterial({ color: 0xd8141c, roughness: 0.22, metalness: 0.05 });
const LEVER_Y = 0.47;
const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.034, 32), chrome);
hub.rotation.z = Math.PI / 2; hub.position.set(0.266, LEVER_Y, 0.03); hub.castShadow = true;
const hubRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.006, 12, 32), chrome);
hubRing.rotation.y = Math.PI / 2; hubRing.position.set(0.251, LEVER_Y, 0.03);
const leverArm = new THREE.Group(); leverArm.position.set(0.29, LEVER_Y, 0.03);
const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.24, 16), chrome); rod.position.y = 0.12; rod.castShadow = true;
const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 32, 20), red); knob.position.y = 0.25; knob.castShadow = true;
leverArm.add(rod, knob);
body.add(hub, hubRing, leverArm);
const leverParts = [rod, knob, hub];

let cabinetMesh = null;

/* ---------------- data ---------------- */
let games = [];
const comps = []; // pre-composed screen frames per game

function composeFrame(g, img, color) {
  const c = document.createElement('canvas'); c.width = SW; c.height = SH;
  const x = c.getContext('2d');
  x.fillStyle = '#05040a'; x.fillRect(0, 0, SW, SH);
  if (img) {
    // blurred backdrop
    const s = Math.max(SW / img.width, SH / img.height) * 1.15;
    x.save(); x.filter = 'blur(22px) brightness(0.45) saturate(1.3)';
    x.drawImage(img, (SW - img.width * s) / 2, (SH - img.height * s) / 2, img.width * s, img.height * s);
    x.restore();
    if (!('filter' in x)) { x.fillStyle = 'rgba(5,4,10,.55)'; x.fillRect(0, 0, SW, SH); }
    const k = Math.min((SW * 0.9) / img.width, (SH * 0.96) / img.height);
    const w = img.width * k, h = img.height * k;
    x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = 30;
    x.drawImage(img, (SW - w) / 2, (SH - h) / 2, w, h);
    x.shadowBlur = 0;
  } else {
    x.fillStyle = color; x.fillRect(0, 0, SW, SH);
    x.fillStyle = '#160f14'; x.font = `900 200px ${getComputedStyle(document.body).fontFamily}`;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText((g.titleZh || g.title || '?').slice(0, 1), SW / 2, SH / 2);
  }
  return c;
}

const overlay = (() => { // CRT scanlines + vignette, drawn on top every frame
  const c = document.createElement('canvas'); c.width = SW; c.height = SH;
  const x = c.getContext('2d');
  x.fillStyle = 'rgba(0,0,0,.16)';
  for (let y = 0; y < SH; y += 3) x.fillRect(0, y, SW, 1);
  const v = x.createRadialGradient(SW / 2, SH / 2, SH * 0.35, SW / 2, SH / 2, SW * 0.72);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)');
  x.fillStyle = v; x.fillRect(0, 0, SW, SH);
  return c;
})();

function drawScreen(offset, speed) {
  const n = games.length; if (!n) return;
  const i = Math.floor(offset), f = offset - i;
  const a = comps[mod(i, n)], b = comps[mod(i + 1, n)];
  scr.clearRect(0, 0, SW, SH);
  const blur = Math.min(10, speed * 0.35);
  if (blur > 0.6) scr.filter = `blur(${blur.toFixed(1)}px)`;
  if (a) scr.drawImage(a, 0, -f * SH);
  if (b) scr.drawImage(b, 0, SH - f * SH);
  scr.filter = 'none';
  // separator band between reel frames
  if (f > 0.002) { scr.fillStyle = '#000'; scr.fillRect(0, SH - f * SH - 3, SW, 6); }
  scr.drawImage(overlay, 0, 0);
  scrTex.needsUpdate = true;
}

function drawMarquee(text) {
  const g = mq.createLinearGradient(0, 0, 0, MH);
  g.addColorStop(0, '#fff6e2'); g.addColorStop(1, '#ffd9a0');
  mq.fillStyle = g; mq.fillRect(0, 0, MW, MH);
  // chasing bulbs
  for (let k = 0; k < 26; k++) {
    const on = (k + Math.floor(bulbPhase)) % 3 === 0;
    mq.fillStyle = on ? '#ff5a36' : '#e6b98a';
    mq.beginPath(); mq.arc(22 + k * 38.5, 22, 9, 0, 7); mq.arc(22 + k * 38.5, MH - 22, 9, 0, 7); mq.fill();
  }
  mq.fillStyle = '#8c0f16';
  let size = 150;
  mq.font = `900 ${size}px "PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",sans-serif`;
  while (mq.measureText(text).width > MW - 120 && size > 60) { size -= 8; mq.font = mq.font.replace(/\d+px/, `${size}px`); }
  mq.textAlign = 'center'; mq.textBaseline = 'middle';
  mq.shadowColor = 'rgba(255,90,54,.55)'; mq.shadowBlur = 18;
  mq.fillText(text, MW / 2, MH / 2 + 6);
  mq.shadowBlur = 0;
  mqTex.needsUpdate = true;
}

/* ---------------- audio (synthesised, no files) ---------------- */
let ac = null;
function audio() { if (!ac) { try { ac = new AudioContext(); } catch { } } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
function blip(freq, dur, type = 'square', vol = 0.05, slide = 0) {
  const a = audio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
const sfx = {
  tick: () => blip(1500 + Math.random() * 300, 0.025, 'square', 0.025),
  clunk: () => { blip(140, 0.18, 'sine', 0.35, -90); blip(60, 0.25, 'triangle', 0.25, -20); },
  ratchet: () => blip(380, 0.03, 'sawtooth', 0.03),
  land: () => { blip(880, 0.12, 'triangle', 0.12); setTimeout(() => blip(1320, 0.28, 'triangle', 0.12), 90); },
  bump: () => blip(90, 0.12, 'sine', 0.18, -40),
};

/* ---------------- physics state ---------------- */
// cabinet rocks around its base: tilt about x (fore/aft) and z (side); small hop on big hits
const rock = { ax: 0, az: 0, vx: 0, vz: 0, y: 0, vy: 0 };
const lever = { a: 0, v: 0, held: false, armed: true };
const reel = { offset: 0, from: 0, to: 0, t0: 0, dur: 0, spinning: false, lastTick: 0, speed: 0 };
let current = 0, landed = false, attract = true, attractT = 0, bulbPhase = 0;

function kick(ax, az, hop = 0) { rock.vx += ax; rock.vz += az; if (hop && rock.y <= 0.0001) rock.vy += hop; }

function spinTo(target, dur, fromAttract = false) {
  reel.from = reel.offset; reel.to = target; reel.t0 = performance.now(); reel.dur = dur; reel.spinning = true;
  attract = fromAttract;
  if (!fromAttract) { landed = false; hideCard(); }
}
function pull() {
  if (reel.spinning && !attract) return;
  const n = games.length; if (!n) return;
  const base = Math.round(reel.offset);
  const jump = n * (2 + Math.floor(Math.random() * 2)) + 1 + Math.floor(Math.random() * (n - 1));
  spinTo(base + jump, 2.6 + Math.random() * 0.7);
  sfx.clunk();
  kick(-1.6, 2.4 * (Math.random() < 0.5 ? -1 : 1), 0.55);
  hint.classList.remove('on'); hintDone = true;
}
function step(dir) {
  if (reel.spinning && !attract) return;
  spinTo(Math.round(reel.offset) + dir, 0.45);
  kick(0, -dir * 0.8);
}

/* ---------------- UI ---------------- */
const card = $('#card'), hint = $('#hint');
let hintDone = false;
function showCard() {
  const g = games[current];
  $('#cName').textContent = g.titleZh || g.title;
  $('#cBlurb').textContent = g.blurb || '';
  $('#cCtl').textContent = g.controls || '';
  card.hidden = false;
}
function hideCard() { card.hidden = true; }

const player = $('#player');
// A fresh iframe per game: navigating an existing iframe adds browser history
// entries, which made the back/exit button need several presses.
function mountFrame(url) {
  const old = $('#frame'); const f = document.createElement('iframe');
  f.id = 'frame'; f.title = '游戏'; f.allowFullscreen = true;
  f.allow = 'autoplay; fullscreen; gamepad; camera; microphone; accelerometer; gyroscope';
  if (url) f.src = url;
  old.replaceWith(f);
}
function openGame(i = current) {
  const g = games[i]; if (!g) return;
  const url = `games/${g.slug}/`;
  $('#pName').textContent = g.titleZh || g.title;
  $('#pDesc').textContent = g.blurb || '';
  $('#pDesc').title = g.controls || '';
  $('#popBtn').href = url;
  player.classList.toggle('portrait', g.orientation === 'portrait');
  mountFrame(url);
  if (!player.open) player.showModal();
  history.replaceState(null, '', `#${g.slug}`);
}
function closeGame() {
  if (!player.open) return;
  mountFrame(null);
  player.close();
  history.replaceState(null, '', location.pathname + location.search);
}
$('#play').addEventListener('click', () => openGame());
$('#prev').addEventListener('click', () => step(-1));
$('#next').addEventListener('click', () => step(1));
$('#closeBtn').addEventListener('click', closeGame);
player.addEventListener('cancel', (e) => { e.preventDefault(); closeGame(); });
addEventListener('keydown', (e) => {
  if (player.open) return;
  if (e.code === 'Space') { e.preventDefault(); lever.v += 14; pull(); }
  else if (e.key === 'Enter' && landed) openGame();
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
});

/* ---------------- pointer: grab lever / shake body / tap screen ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let drag = null, shakeEnergy = 0, lastShakeDir = 0;
function pick(e) {
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects([...leverParts, screen, marquee, ...(cabinetMesh ? [cabinetMesh] : [])], false);
  return hits[0]?.object || null;
}
canvas.addEventListener('pointerdown', (e) => {
  audio(); askMotion();
  const o = pick(e);
  if (!o) return;
  canvas.setPointerCapture(e.pointerId);
  if (leverParts.includes(o)) { drag = { kind: 'lever', y0: e.clientY, a0: lever.a }; lever.held = true; }
  else drag = { kind: 'body', x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), onScreen: o === screen };
});
canvas.addEventListener('pointermove', (e) => {
  mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1;
  if (!drag) {
    const o = pick(e);
    canvas.style.cursor = o && leverParts.includes(o) ? 'grab' : o === screen && landed ? 'pointer' : o ? 'grab' : 'default';
    return;
  }
  if (drag.kind === 'lever') {
    const px = Math.max(innerHeight * 0.18, 120);
    lever.a = Math.max(0, Math.min(1.15, drag.a0 + (e.clientY - drag.y0) / px));
    canvas.style.cursor = 'grabbing';
  } else {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    kick(dy * 0.012, -dx * 0.02);
    const dir = Math.sign(dx);
    shakeEnergy += Math.abs(dx) + Math.abs(dy) * 0.5;
    if (dir && dir !== lastShakeDir && Math.abs(dx) > 4) { shakeEnergy += 60; lastShakeDir = dir; }
    if (shakeEnergy > 700) { shakeEnergy = 0; pull(); }
  }
});
function endDrag(e) {
  if (!drag) return;
  if (drag.kind === 'lever') {
    lever.held = false;
    if (lever.a > 0.85) pull();
  } else {
    const moved = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
    if (moved < 8 && performance.now() - drag.t0 < 400) {
      if (drag.onScreen && landed) openGame();
      else { kick(-0.5, (Math.random() - 0.5) * 0.8); sfx.bump(); }
    }
  }
  drag = null; canvas.style.cursor = 'default';
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
const mouse = { x: 0, y: 0 };

// phone: physically shaking the device pulls the lever
let motionAsked = false, lastShake = 0;
function askMotion() {
  if (motionAsked) return; motionAsked = true;
  const DM = window.DeviceMotionEvent;
  if (DM && typeof DM.requestPermission === 'function') DM.requestPermission().then((s) => s === 'granted' && listenMotion()).catch(() => { });
  else if (DM) listenMotion();
}
function listenMotion() {
  addEventListener('devicemotion', (e) => {
    const a = e.acceleration || e.accelerationIncludingGravity; if (!a) return;
    const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0) - (e.acceleration ? 0 : 9.8);
    if (m > 2) kick(0, (a.x || 0) * 0.03);
    const now = performance.now();
    if (m > 14 && now - lastShake > 1500 && !player.open) { lastShake = now; lever.v += 14; pull(); }
  });
}

/* ---------------- layout ---------------- */
const target = new THREE.Vector3(), camDir = new THREE.Vector3(0.38, 0.2, 1).normalize();
let baseDist = 2.4;
function layout() {
  const w = innerWidth, h = innerHeight, asp = w / h;
  renderer.setSize(w, h, false); camera.aspect = asp;
  const portrait = asp < 1;
  const needH = portrait ? Math.max(1.35, 0.95 / asp) * 1.25 : 1.3;
  baseDist = needH / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  if (portrait) target.set(0.02, 0.36, 0);
  else target.set(asp > 1.3 ? 0.33 : 0.18, 0.5, 0);
  camera.updateProjectionMatrix();
}
addEventListener('resize', layout); layout();

/* ---------------- loop ---------------- */
const clock = new THREE.Clock();
const ease = (p) => 1 - Math.pow(1 - p, 4);
const tmpV = new THREE.Vector3();
function tick() {
  const dt = Math.min(clock.getDelta(), 1 / 30);
  const now = performance.now();

  // cabinet spring-damper rock + gravity hop
  const k = 70, c = 7.5;
  rock.vx += (-k * rock.ax - c * rock.vx) * dt; rock.vz += (-k * rock.az - c * rock.vz) * dt;
  rock.ax += rock.vx * dt; rock.az += rock.vz * dt;
  rock.ax = THREE.MathUtils.clamp(rock.ax, -0.16, 0.16); rock.az = THREE.MathUtils.clamp(rock.az, -0.2, 0.2);
  rock.vy -= 9.8 * dt; rock.y += rock.vy * dt;
  if (rock.y < 0) { if (rock.vy < -0.6) { kick((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 1.2); sfx.bump(); } rock.y = 0; rock.vy = rock.vy < -0.6 ? -rock.vy * 0.25 : 0; }
  pivot.rotation.set(rock.ax, 0, rock.az); pivot.position.y = rock.y;

  // lever spring
  if (!lever.held) { lever.v += (-160 * lever.a - 11 * lever.v) * dt; lever.a += lever.v * dt; if (lever.a < 0) { lever.a = 0; lever.v = -lever.v * 0.3; } }
  if (lever.a > 1.2) { lever.a = 1.2; lever.v = 0; }
  const notch = Math.floor(lever.a * 8);
  if (notch !== lever.lastNotch) { if (lever.held) sfx.ratchet(); lever.lastNotch = notch; }
  leverArm.rotation.x = lever.a;

  // reel
  if (reel.spinning) {
    const p = Math.min(1, (now - reel.t0) / (reel.dur * 1000));
    const prev = reel.offset;
    reel.offset = reel.from + (reel.to - reel.from) * ease(p);
    reel.speed = Math.abs(reel.offset - prev) / dt;
    if (Math.floor(reel.offset) !== Math.floor(prev) && now - reel.lastTick > 35) { if (!attract) sfx.tick(); reel.lastTick = now; if (!attract) kick(0.04, (Math.random() - 0.5) * 0.1); }
    if (p >= 1) {
      reel.spinning = false; reel.offset = reel.to; reel.speed = 0;
      current = mod(Math.round(reel.offset), games.length);
      drawMarquee(games[current].titleZh || games[current].title);
      if (!attract) { landed = true; sfx.land(); kick(0.9, 0, 0.18); showCard(); }
    }
  } else if (attract && games.length) {
    attractT += dt;
    if (attractT > 2.4) { attractT = 0; spinTo(Math.round(reel.offset) + 1, 0.7, true); }
  }
  drawScreen(reel.offset, reel.speed);

  // marquee bulbs chase faster while spinning
  const bp = bulbPhase; bulbPhase += dt * (reel.spinning && !attract ? 14 : 2.5);
  if (Math.floor(bp) !== Math.floor(bulbPhase) && games.length) drawMarquee(games[current].titleZh || games[current].title);
  mqGlow.intensity = 1.1 + Math.sin(now / 180) * 0.15;

  // camera with gentle parallax
  const d = baseDist;
  camera.position.copy(target).addScaledVector(camDir, d);
  camera.position.x += mouse.x * 0.08 * d; camera.position.y += -mouse.y * 0.05 * d;
  camera.lookAt(target);

  // lever hint arrow
  if (!hintDone && cabinetMesh) {
    knob.getWorldPosition(tmpV); tmpV.project(camera);
    hint.style.transform = `translate(${(tmpV.x * 0.5 + 0.5) * innerWidth + 26}px, ${(-tmpV.y * 0.5 + 0.5) * innerHeight - 10}px)`;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

/* ---------------- boot ---------------- */
const palette = ['#ff5a36', '#ffcf3f', '#7fc8ff', '#d4f25a', '#ff7aa8', '#b48cff', '#4fe3c1'];
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
Promise.all([
  fetch('games.json').then((r) => r.json()),
  new Promise((res, rej) => loader.load('assets/models/cabinet.glb', res, undefined, rej)),
]).then(([list, gltf]) => {
  games = list;
  const model = gltf.scene;
  model.rotation.y = -Math.PI / 2; // model faces +x; turn it to face the camera
  model.position.y = MODEL_H;
  model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; cabinetMesh = o; o.material.envMapIntensity = 1.2; } });
  body.add(model);

  // start on a random game
  const start = Math.floor(Math.random() * games.length);
  reel.offset = start; current = start;
  if (location.hash) { const i = games.findIndex((g) => `#${g.slug}` === location.hash); if (i >= 0) { reel.offset = current = i; attract = false; landed = true; showCard(); } }
  // covers: current + neighbours first, the rest a few at a time in the background
  games.forEach((g, i) => { comps[i] = composeFrame(g, null, palette[i % palette.length]); });
  const loadCover = (i) => new Promise((res) => {
    const g = games[i]; if (!g || !g.cover || g._loading) return res(); g._loading = true;
    const img = new Image(); img.decoding = 'async';
    img.onload = () => { comps[i] = composeFrame(g, img); res(); }; img.onerror = res; img.src = g.cover;
  });
  const order = [0, 1, -1, 2, -2].map((d) => mod(current + d, games.length));
  Promise.all(order.map(loadCover)).then(async () => {
    const rest = games.map((_, i) => i).filter((i) => !order.includes(i));
    for (let k = 0; k < rest.length; k += 3) await Promise.all(rest.slice(k, k + 3).map(loadCover));
  });
  drawMarquee(games[current].titleZh || games[current].title);
  $('#loading').classList.add('done');
  if (!landed) setTimeout(() => { if (!hintDone) hint.classList.add('on'); }, 900);
  kick(0, 0, 0.5);
  requestAnimationFrame(tick);
}).catch((err) => { console.error(err); $('#loading').textContent = '加载失败，请刷新重试'; });
