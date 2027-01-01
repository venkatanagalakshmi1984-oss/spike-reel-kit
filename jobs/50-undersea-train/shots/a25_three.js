// Now there are three tunnels: two for trains, the middle one for escape.
import { Wd, art, ez, h1, personD, pk, rr, sayT, tagT, trainF, tubeF } from './utrain.js';
export async function build({ dur = 6.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.90 pop 2.10 pop 2.40 ding 3.30
  return art(stage, dur, { bg: g => { g.fillStyle = '#f1ecd9'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 90; i++) rr(g, h1(i) * 1080 - 50, h1(i + 9) * 1900, 50 + h1(i + 3) * 90, 14, 7, i % 2 ? '#dcd2b0' : '#fffdf4'); }, fg: (g, t) => { const k = ez((t - 0.80) / .5); for (const s of [-1, 1]) { rr(g, s < 0 ? 380 : 590, 790, 110, 74, 4, '#2b2622', INK, 12); tubeF(g, 540 + s * 320, 790, 220 * k + 1); if (t > 2.00 + (s + 1) * .2) trainF(g, 540 + s * 320, 900, 1.15 * pk(t, 2.00 + (s + 1) * .2), 'h'); } tubeF(g, 540, 830, 132 * k + 1, '#8fdc9a'); if (t > 3.20) { const q = pk(t, 3.20); personD(g, 540, 896, 150 * q + 1, 'guy', 'h', 'up'); } tagT(g, 'రైలు 1', 220, 1100, null, null, '#2f7fd0', pk(t, 2.05), 62); tagT(g, 'రైలు 2', 860, 1100, null, null, '#2f7fd0', pk(t, 2.40), 62); tagT(g, 'తప్పించుకునే దారి', 540, 540, 540, 700, '#1f9d4d', pk(t, 3.30), 60); }, items: [sayT('మూడు సొరంగాలు', 0, 5.5, 0.80, '#e01b1b', { hide: 3.90 }), sayT('ప్రమాదం వస్తే... మధ్యలోది!', 0, 5.5, 3.94, '#1f9d4d')] });
}
