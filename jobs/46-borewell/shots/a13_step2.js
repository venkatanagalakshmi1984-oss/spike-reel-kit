// Step two: the rock.
import { Wd, art, boom, boreW, ez, faceT, lerp, look, sayT } from './bore.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.22 boom 1.17
  return art(stage, dur, { fg: (g, t) => look(g, 540, 470, 1.1, () => { boreW(g, t, { hole: 424, cas: 430, hw: 58, tool: lerp(200, 420, ez((t - 0.27) / .8)) }); faceT(g, 540, 720, 90, t > 1.17 ? 'o' : 'a'); }), items: [sayT('2. రాయి పగలగొట్టడం', 0, 5.5, 0.22, '#e01b1b')], shake: [1.17] });
}
