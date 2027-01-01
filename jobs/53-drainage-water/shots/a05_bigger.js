// The street pipes join a still bigger pipe.
import { MUD, Wd, art, boom, ez, lerp, pk, sayT, soilT, tagT, wpipeT } from './drain.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.30 boom 1.80
  return art(stage, dur, { bg: g => soilT(g, 0, 0, 1080, 1920, '#a9713d', '#54351c', 3), fg: (g, t) => { wpipeT(g, [[150, 320], [330, 860]], 90, MUD, t, 1); wpipeT(g, [[540, 300], [540, 860]], 90, MUD, t, 1); wpipeT(g, [[930, 320], [750, 860]], 90, MUD, t, 1); const k = ez((t - 1.10) / .4); wpipeT(g, [[-60, 930], [1140, 1010]], lerp(120, 250, k), MUD, t, 1.3); for (const [x, y] of [[150, 560], [540, 560], [930, 560]]) tagT(g, 'వీధి', x < 300 ? 250 : x > 800 ? 830 : 540, y - 100, null, null, '#fff', pk(t, 0.20 + x / 3000), 52); tagT(g, 'చాలా పెద్ద పైపు', 540, 975, null, null, '#1c1612', pk(t, 1.70), 70); }, items: [sayT('ఇంకా పెద్ద పైపు!', 0, 5.5, 1.20, '#e01b1b')], shake: [1.80] });
}
