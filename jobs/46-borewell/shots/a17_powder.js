// They turn the rock into powder.
import { Wd, art, boom, boreW, cir, clamp01, h1, lerp, look, sayT } from './bore.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.47 rush 0.97
  return art(stage, dur, { fg: (g, t) => look(g, 540, 930, 1.9, () => { const y = lerp(960, 1010, clamp01((t - 0.07) / 2)); boreW(g, t, { hole: y + 4, tool: y, hit: 1 }); for (let i = 0; i < 40; i++) { const q = (h1(i) + t * 1.5) % 1, s = i % 2 ? 1 : -1; cir(g, 540 + s * (6 + q * 34), y + 2 - q * q * 120, 4 + h1(i + 3) * 6, i % 3 ? '#d7dce0' : '#aab2b8', 2.5); } }), items: [sayT('రాయి పొడి అవుతుంది!', 0, 5.5, 0.47, '#e01b1b')], shake: [[0.17, .05], [0.67, .05], [1.17, .05]] });
}
