// The Diwali rocket goes up and bang!
import { Wd, art, boom, boomT, bursT, cir, ez, h1, lerp, nightT, pk, rokT, sayT } from './fire.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.80 boom 2.30
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { const k = ez((t - 0.30) / 1.9); if (t < 2.30) { for (let i = 0; i < 14; i++) { const q = i / 14; cir(g, 540 + (h1(i) - .5) * 40, lerp(1100, 720, k) + 190 + q * 260 * k, 22 * (1 - q), `rgba(255,190,90,${(1 - q) * .8})`, 0); } rokT(g, 540, lerp(1020, 640, k), .8, 0, t); } bursT(g, 540, 640, 400, t - 2.30, '#ffd23c'); boomT(g, 'ఢాం!', 540, 640, 190, pk(t, 2.30, 2.85)); }, items: [sayT('ఢాం!', 0, 5.5, 2.30, '#e01b1b')], shake: [[2.35, .08]] });
}
