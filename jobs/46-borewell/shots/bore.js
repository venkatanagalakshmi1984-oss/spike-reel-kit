// Pictures for job 46 (how a borewell is drilled).
export * from './kit.js';
export * from './more.js';
export * from './live.js';
export * from './te.js';
import { rr, h1, clamp01, poly, cir, line } from './kit.js';
import { ell } from './more.js';
import { headD, personD } from './live.js';
import { txtT, curvT, soilT, rockT, skyT, cloudT, dropT, at, wavT, faceT, ez, lerp, arrT } from './te.js';
const INK = '#1c1612', WA = '#2f8fd6', MUD = '#8a6238', ST = '#c9d2da', DK = '#59636b';
// world: ground at y 0, soft soil to 420, hard rock below, water cracks around y 1780. Hole at x 540.
export const CR = [[[590, 1760], [690, 1700], [800, 1750], [930, 1690], [1180, 1740]], [[500, 1800], [390, 1850], [290, 1800], [150, 1870], [-120, 1830]], [[690, 1700], [740, 1600], [840, 1570]], [[390, 1850], [350, 1950], [240, 1990]]];
export const crackW = (g, wet = 1, t = 0) => { for (const c of CR) { line(g, c, INK, 58); line(g, c, wet ? WA : '#2b2f34', 38); if (wet) line(g, c.map(([x, y]) => [x, y - 9]), 'rgba(255,255,255,.35)', 7); } };
export const houseT = (g, x, y, k = 1, c = '#ffe3b8') => at(g, x, y, k, () => { rr(g, -130, -190, 260, 190, 6, c, INK, 13); poly(g, [[-170, -180], [0, -320], [170, -180]], '#e0592a', 14); rr(g, -32, -120, 64, 120, 6, '#8a4a22', INK, 10); for (const X of [-86, 86]) rr(g, X - 26, -140, 52, 52, 5, '#bfe6fa', INK, 9); });
export const treeT = (g, x, y, k = 1) => at(g, x, y, k, () => { rr(g, -18, -150, 36, 150, 8, '#8a4a22', INK, 11); for (const [a, b, r] of [[-60, -190, 66], [56, -200, 70], [0, -270, 78]]) cir(g, a, b, r, '#3f9d4d', 12); for (const [a, b, r] of [[-60, -190, 58], [56, -200, 62], [0, -270, 70], [0, -200, 60]]) cir(g, a, b, r, '#3f9d4d', 0); });
// drilling lorry with the mast over the hole; d = shake
export const rigT = (g, t, on = 1) => { const j = on ? Math.sin(t * 46) * 3 : 0; for (const X of [90, 210, 430]) { cir(g, X, -44, 46, '#2f3239', 11); cir(g, X, -44, 22, '#e6ecf0', 7); } rr(g, 30, -110, 450, 40, 6, DK, INK, 11); poly(g, [[30, -110], [30, -260], [120, -260], [170, -190], [170, -110]], '#ffb703', 13); poly(g, [[52, -236], [112, -236], [146, -186], [52, -186]], '#bfe6fa', 8); rr(g, 200, -200, 200, 92, 10, '#1f9d4d', INK, 12); txtT(g, 'గాలి', 300, -150, 56, '#fff'); curvT(g, [[400, -160], [470, -180, 480, -420], [500, -520, 534, -500]], '#3a4048', 14, 10); for (const X of [486, 594]) { line(g, [[X, 0], [X, -600]], INK, 30); line(g, [[X, 0], [X, -600]], '#e0592a', 15); } for (let y = -560; y < 0; y += 92) { line(g, [[486, y], [594, y + 70]], INK, 18); line(g, [[486, y], [594, y + 70]], '#e0592a', 7); } rr(g, 490, -540 + j, 100, 80, 12, '#2f7fd0', INK, 12); };
// hammer with its bit at the lower end y; hit = 0..1 push
export const hamT = (g, x, y, k = 1, hit = 0) => at(g, x, y, k, () => { rr(g, -30, -330, 60, 220, 10, '#2f7fd0', INK, 12); faceT(g, 0, -226, 24, 'a'); rr(g, -24, -116 + hit * 10, 48, 60, 4, ST, INK, 10); at(g, 0, hit * 14, 1, () => { poly(g, [[-36, -62], [36, -62], [44, -16], [-44, -16]], '#8b939b', 11); for (const X of [-32, -11, 11, 32]) cir(g, X, -12, 11, '#ffd23c', 6); }); });
// whole world. o.hole depth, o.cas casing depth, o.tool lower end of the hammer, o.wet, o.rig, o.hw half width in the soil, o.up colour that flies up beside the rod, o.air, o.fall soil that falls in 0..1
export function boreW(g, t, o = {}) { skyT(g, 0, '#58b6f4', '#e8f8ff', -1400, -500, 1600); cloudT(g, 160, -700, 1.1); cloudT(g, 940, -780, 1.2); if (o.home !== 0) { houseT(g, 900, 0, 1); treeT(g, 1120, 0, 1); treeT(g, -60, 0, 1.1); } soilT(g, -500, 0, 1600, 420, '#b07a44', '#8d5a2e', 7); rockT(g, -500, 420, 1600, 2900, '#98a0a7', '#4a5158', 5); line(g, [[-500, 420], [1600, 420]], INK, 9); g.fillStyle = '#6fb75f'; g.fillRect(-500, -12, 2100, 26); line(g, [[-500, 14], [1600, 14]], INK, 7); crackW(g, o.wet ?? 1, t);
  const H = o.hole || 0, hw = o.hw || 52; if (H > 0) { const s = Math.min(H, 420); g.fillStyle = '#2b1c10'; g.fillRect(540 - hw, -14, hw * 2, s + 14); if (H > 420) { g.fillStyle = '#1d2125'; g.fillRect(496, 420, 88, H - 420); } for (const q of [-1, 1]) { line(g, [[540 + q * hw, -12], [540 + q * hw, s]], INK, 9); if (H > 420) line(g, [[540 + q * 44, 420], [540 + q * 44, H]], INK, 9); } line(g, [[496, H], [584, H]], INK, 9); }
  if (o.fill) { g.fillStyle = WA; g.fillRect(501, o.fill, 78, H - o.fill - 5); }
  if (o.fall) for (let i = 0; i < 22; i++) { const q = clamp01(o.fall * 1.6 - h1(i) * .6), Y = lerp(40 + h1(i + 3) * 200, 330 - h1(i + 8) * 120, q * q), X = 540 + (i % 2 ? 1 : -1) * lerp(hw + 20, h1(i + 5) * 40, q); cir(g, X, Y, 26 + h1(i) * 16, '#a5713d', 8); }
  if (o.up) for (let i = 0; i < 46; i++) { const q = (h1(i) + t * 1.3) % 1, Y = lerp((o.tool || H) - 20, -10, q); cir(g, 540 + (i % 2 ? 1 : -1) * (33 + h1(i + 4) * 8), Y, 10 + h1(i + 7) * 6, o.up, 4); }
  if (o.tool) { const y = o.tool; line(g, [[540, -460], [540, y - 320]], INK, 44); line(g, [[540, -460], [540, y - 320]], ST, 28); if (o.air) for (let i = 0; i < 14; i++) { const q = (i / 14 + t * 1.1) % 1, Y = lerp(-440, y - 320, q); poly(g, [[540, Y + 24], [550, Y], [530, Y]], '#2f7fd0', 0); } hamT(g, 540, y, 1, o.hit ? (Math.sin(t * 40) + 1) / 2 : 0); }
  if (o.cas) for (const q of [-1, 1]) { rr(g, 540 + q * (hw - 2) - 11, -46, 22, o.cas + 46, 4, '#e9eef2', INK, 8); } if (o.rig) rigT(g, t, o.hit); }
// cloud of dust or water over the hole; k strength
export const spoutT = (g, t, x, y, h, c, k = 1, n = 40) => { for (let i = 0; i < n; i++) { const q = (h1(i) + t * 1.1) % 1, a = (h1(i + 9) - .5) * 2; cir(g, x + a * (40 + q * 190) * k, y - Math.sin(q * 2.4) * h * (.6 + h1(i + 2) * .5), (16 + q * 42) * (.6 + h1(i + 1) * .7), c, 0); } };
export const rulT = (g, x, n = 5, st = 356) => { for (let i = 1; i <= n; i++) { line(g, [[x - 40, i * st], [x + 30, i * st]], '#fff', 9); txtT(g, i * 100 + ' అడుగులు', x + 46, i * st, 46, '#fff', 0, 'left'); } line(g, [[x, 0], [x, n * st]], '#fff', 8); };
export const noteT = (g, x, y, r = 0, k = 1) => at(g, x, y, k, () => { rr(g, -90, -46, 180, 92, 8, '#b9a2e0', INK, 9); cir(g, 0, 0, 30, '#efe6ff', 6); txtT(g, '₹', 0, 2, 44, INK); txtT(g, '500', -58, -20, 26, INK); }, r);
// electric pump that hangs in the water, top at y
export const motT = (g, x, y, k = 1, m = 'h') => at(g, x, y, k, () => { rr(g, -30, 0, 60, 300, 16, '#1f9d4d', INK, 12); rr(g, -30, 110, 60, 46, 0, '#ffd23c', INK, 9); faceT(g, 0, 60, 24, m); });
export const kidT = (g, x, y, h, m, arms) => personD(g, x, y, h, 'kid', m, arms);
