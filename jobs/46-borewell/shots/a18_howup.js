// How does that powder come up?
import { Wd, arrT, art, boreW, cir, ez, h1, look, pk, qT, rig, sayT, tagT } from './bore.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.97
  return art(stage, dur, { fg: (g, t) => look(g, 540, 660, .8, () => { boreW(g, t, { hole: 1030, cas: 430, hw: 58, tool: 1016, rig: 1 }); for (let i = 0; i < 24; i++) cir(g, 540 + (i % 2 ? 1 : -1) * (22 + h1(i) * 20), 1010 - h1(i + 6) * 120, 11, '#d7dce0', 4); arrT(g, 700, 960, 700, 560, '#ffd23c', 36, ez((t - 0.87) / .5)); qT(g, 860, 760, 110, pk(t, 1.27)); tagT(g, 'పొడి', 300, 960, 500, 970, '#fff', pk(t, 0.37), 66); }), items: [sayT('పొడి పైకి ఎలా వస్తుంది?', 0, 5.5, 0.37, '#8338ec')] });
}
