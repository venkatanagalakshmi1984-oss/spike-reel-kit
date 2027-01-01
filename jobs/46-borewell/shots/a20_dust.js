// That is why there is so much dust.
import { Wd, art, boom, boreW, look, personD, rig, sayT, spoutT } from './bore.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.13 boom 1.93
  return art(stage, dur, { fg: (g, t) => { look(g, 560, -190, .98, () => { boreW(g, t, { hole: 800, cas: 430, hw: 58, tool: 790, hit: 1, rig: 1 }); personD(g, 800, 20, 330, 'amma', 'z', 'up'); spoutT(g, t, 540, -10, 520, 'rgba(214,206,190,.72)', 1.5, 70); }); }, items: [sayT('అందుకే అంత దుమ్ము!', 0, 5.5, 0.08, '#8a6a44')] });
}
