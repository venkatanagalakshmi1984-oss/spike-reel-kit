// If not, the money is lost.
import { Wd, art, boom, clamp01, flatT, h1, lerp, noteT, personD, sayT, wavT } from './bore.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.03 pop 1.03
  return art(stage, dur, { bg: g => flatT(g, '#cfe6ff', '#5f93c8'), fg: (g, t) => { personD(g, 540, 1000, 560, 'guy', 's', 'open', { legs: true }); wavT(g, 0, 1080, 930, t, 'rgba(47,143,214,.92)', 1000, 16); if (t > 0.93) for (let i = 0; i < 6; i++) { const q = clamp01((t - 0.93 - i * .1) / .7); noteT(g, [170, 360, 560, 740, 920, 300][i], lerp(480, 950 + (i % 3) * 80 + Math.sin(t * 4 + i) * 10, q * q), (h1(i) - .5) * 1 + Math.sin(t * 3 + i) * .1, 1.05); } }, items: [sayT('లేకపోతే...', 0, 5.5, 0.06, '#4a4f57', { hide: 0.97 }), sayT('డబ్బు నీళ్ళపాలు!', 0, 5.5, 1.01, '#e01b1b')], shake: [1.03] });
}
