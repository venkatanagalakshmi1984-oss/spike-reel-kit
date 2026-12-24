// Procedural canvas textures for the stylised-realistic city look.
import * as THREE from 'three';

const rnd = (() => { let s = 1337; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
export const rand = rnd;
export const pick = a => a[Math.floor(rnd() * a.length)];

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function jitter(hex, amt) {
  const c = new THREE.Color(hex); const hsl = {}; c.getHSL(hsl);
  c.setHSL(hsl.h + (rnd() - .5) * amt * .1, Math.min(1, Math.max(0, hsl.s + (rnd() - .5) * amt)), Math.min(1, Math.max(0, hsl.l + (rnd() - .5) * amt)));
  return '#' + c.getHexString();
}
function noise(g, w, h, a = 0.06, n = 9000) {
  for (let i = 0; i < n; i++) { g.fillStyle = rnd() < .5 ? `rgba(0,0,0,${a * rnd()})` : `rgba(255,255,255,${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
}
function tex(c, { repeat = [1, 1], srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Brick wall pattern drawn into a context region.
function bricks(g, x0, y0, w, h, base, mortar = '#cbc3b5', bh = 14, bw = 40) {
  g.fillStyle = mortar; g.fillRect(x0, y0, w, h);
  for (let y = 0, r = 0; y < h; y += bh, r++) {
    for (let x = (r % 2) * -bw / 2; x < w; x += bw) {
      g.fillStyle = jitter(base, .12); g.fillRect(x0 + x + 1.5, y0 + y + 1.5, bw - 3, bh - 3);
    }
  }
}

// One window bay x one floor module. style: brick|paint|stone ; returns {map, emissive, bump}
export function facadeModule({ wall = '#b4533c', style = 'brick', frame = '#f1ece2', glass = 'blue', seed = 0, lit = 0.35 } = {}) {
  const W = 256, H = 320;
  const [c, g] = cv(W, H), [e, ge] = cv(W, H);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);
  if (style === 'brick') bricks(g, 0, 0, W, H, wall);
  else { g.fillStyle = wall; g.fillRect(0, 0, W, H); if (style === 'paint') { for (let y = 0; y < H; y += 20) { g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(0, y, W, 2); } } noise(g, W, H, .08, 6000); }
  // cornice band at floor line
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, H - 14, W, 6); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, H - 8, W, 8);
  // window
  const wx = 62, wy = 54, ww = 132, wh = 188;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(wx - 6, wy - 4, ww + 12, wh + 18); // recess shadow
  g.fillStyle = frame; g.fillRect(wx - 10, wy - 10, ww + 20, 10); g.fillRect(wx - 12, wy + wh, ww + 24, 14); // lintel + sill
  const grd = g.createLinearGradient(0, wy, 0, wy + wh);
  if (glass === 'blue') { grd.addColorStop(0, '#9fc6ee'); grd.addColorStop(.45, '#4f79a8'); grd.addColorStop(1, '#22344f'); }
  else { grd.addColorStop(0, '#5f6f80'); grd.addColorStop(1, '#1d2530'); }
  g.fillStyle = grd; g.fillRect(wx, wy, ww, wh);
  // sky reflection streak
  g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(wx + 20, wy); g.lineTo(wx + 60, wy); g.lineTo(wx + 10, wy + wh); g.lineTo(wx, wy + wh); g.fill();
  // blinds on some
  const blinds = rnd() < .45;
  if (blinds) { const bh = 30 + rnd() * 110; for (let y = wy; y < wy + bh; y += 7) { g.fillStyle = '#e9e4d8'; g.fillRect(wx, y, ww, 4); } }
  g.strokeStyle = frame; g.lineWidth = 8; g.strokeRect(wx, wy, ww, wh); g.lineWidth = 6;
  g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh * .42); g.lineTo(wx + ww, wy + wh * .42); g.stroke();
  // night emissive
  if (rnd() < lit) { const k = ge.createLinearGradient(0, wy, 0, wy + wh); k.addColorStop(0, '#ffd89a'); k.addColorStop(1, '#ff9e45'); ge.fillStyle = k; ge.fillRect(wx + 4, wy + 4, ww - 8, wh - 8); }
  return { map: tex(c), emissive: tex(e) };
}

export function shopfront({ wall = '#2b2b2b', awning = ['#c8202a', '#f4f1ea'] } = {}) {
  const W = 512, H = 256; const [c, g] = cv(W, H);
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  const grd = g.createLinearGradient(0, 40, 0, H); grd.addColorStop(0, '#9cc0e4'); grd.addColorStop(.6, '#3d5c80'); grd.addColorStop(1, '#1b2636');
  g.fillStyle = grd; g.fillRect(30, 50, 300, 190); g.fillRect(360, 70, 120, 186);
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(60, 50, 30, 190);
  g.strokeStyle = '#d8d2c4'; g.lineWidth = 8; g.strokeRect(30, 50, 300, 190); g.strokeRect(360, 70, 120, 186);
  g.beginPath(); g.moveTo(180, 50); g.lineTo(180, 240); g.stroke();
  g.fillStyle = '#e6dfcf'; g.fillRect(0, 0, W, 34);
  return tex(c);
}

export function awningTex(colors = ['#c8202a', '#f4f1ea']) {
  const [c, g] = cv(256, 64);
  for (let i = 0; i < 8; i++) { g.fillStyle = colors[i % 2]; g.fillRect(i * 32, 0, 32, 64); }
  g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 54, 256, 10);
  return tex(c);
}

export function curtainWall({ tint = '#5d86b8' } = {}) {
  const W = 256, H = 256; const [c, g] = cv(W, H);
  const grd = g.createLinearGradient(0, 0, W, H); grd.addColorStop(0, '#cfe2f5'); grd.addColorStop(.5, tint); grd.addColorStop(1, '#2a3f5c');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = '#d9dde2'; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 5, H); for (let y = 0; y < H; y += 64) g.fillRect(0, y, W, 7);
  return tex(c);
}

export function asphalt({ lanes = true, len = 8 } = {}) {
  const W = 512, H = 512; const [c, g] = cv(W, H);
  g.fillStyle = '#56575a'; g.fillRect(0, 0, W, H); noise(g, W, H, .1, 40000);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(30,30,30,${.05 + rnd() * .08})`; g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 20 + rnd() * 80, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  if (lanes) {
    g.fillStyle = '#f2c230'; g.fillRect(W / 2 - 10, 0, 7, H); g.fillRect(W / 2 + 3, 0, 7, H);           // double yellow
    g.fillStyle = '#ececec'; for (let y = 0; y < H; y += 128) { g.fillRect(W * .25 - 4, y, 8, 70); g.fillRect(W * .75 - 4, y, 8, 70); }
    g.fillRect(8, 0, 8, H); g.fillRect(W - 16, 0, 8, H);
  }
  return tex(c);
}

export function crosswalk() {
  const [c, g] = cv(512, 128); g.fillStyle = '#56575a'; g.fillRect(0, 0, 512, 128); noise(g, 512, 128, .1, 8000);
  g.fillStyle = '#efefef'; for (let x = 10; x < 512; x += 48) g.fillRect(x, 10, 26, 108);
  return tex(c);
}

export function pavement() {
  const W = 256, H = 256; const [c, g] = cv(W, H);
  g.fillStyle = '#a9a7a2'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 64) for (let x = 0; x < W; x += 64) { g.fillStyle = jitter('#c9c6bf', .06); g.fillRect(x + 2, y + 2, 60, 60); }
  noise(g, W, H, .08, 8000); return tex(c);
}

export function roofTex() {
  const [c, g] = cv(256, 256); g.fillStyle = '#d8d5cf'; g.fillRect(0, 0, 256, 256); noise(g, 256, 256, .12, 12000);
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(rnd() * 256, rnd() * 256, 40 + rnd() * 60, 30 + rnd() * 50); }
  return tex(c);
}

// Big readable sign texture (Montserrat / Archivo must be loaded first)
export function signTex(text, { bg = '#14a04a', fg = '#ffffff', w = 1024, h = 192, font = '900 110px Montserrat', border = '#0b6b30', bulbs = true } = {}) {
  const [c, g] = cv(w, h);
  g.fillStyle = border; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(14, 14, w - 28, h - 28);
  if (bulbs) { for (let x = 30; x < w; x += 44) { [10, h - 10].forEach(y => { g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }); } }
  g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 6, w - 80);
  return tex(c, { repeat: [1, 1] });
}

export function letteringTex(text, { color = '#3b2a1a', font = '800 64px Archivo', w = 2048, h = 96 } = {}) {
  const [c, g] = cv(w, h); g.clearRect(0, 0, w, h);
  g.fillStyle = color; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2, w - 40);
  const t = tex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}

export function cloudTex() {
  const [c, g] = cv(512, 256);
  for (let i = 0; i < 26; i++) {
    const x = 90 + rnd() * 330, y = 120 + (rnd() - .5) * 70 - Math.sin((x - 90) / 330 * Math.PI) * 40, r = 30 + rnd() * 55;
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(255,255,255,.9)'); rg.addColorStop(.6, 'rgba(250,250,255,.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
