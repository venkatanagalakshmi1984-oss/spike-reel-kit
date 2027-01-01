// Step two, removing the rock: lorries take it out.
import { Wd, arrT, art, at, boreT, boulT, clamp01, ez, lerp, pk, sayT, tagT, truckT } from './atal.js';
export async function build({ dur = 4.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 2.97
  return art(stage, dur, { bg: g => boreT(g), fg: (g, t) => { const go = ez((t - 2.97) / 1.4); for (let i = 0; i < 14; i++) at(g, 780 + (i % 5) * 46, 1200 - Math.floor(i / 5) * 60, .2, () => boulT(g, 0, 0, 1), i); g.save(); g.translate(440 - go * 900, 0); g.translate(0, 0); g.scale(-1, 1); truckT(g, 0, 1226, 1.0, t > 1.87 ? 1 : 0); g.restore(); if (t > 0.97 && t < 1.97) for (let i = 0; i < 5; i++) { const q = clamp01((t - 1.07 - i * .12) / .4); at(g, lerp(820, 440 + i * 20, q), lerp(1140, 960, q) - Math.sin(q * 3.1) * 200, .17, () => boulT(g, 0, 0, 1), i + q * 4); } if (go > .3) arrT(g, 820, 760, 560, 760, '#ffd23c', 40, ez((t - 3.47) / .4)); tagT(g, 'బయటికి', 690, 660, null, null, '#fff', pk(t, 3.47), 64); }, items: [sayT('2. రాళ్ళు తీయడం', 0, 5.5, 0.27, '#e01b1b')] });
}
