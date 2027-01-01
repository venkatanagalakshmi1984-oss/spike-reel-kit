// Step one: the workers go down in a big lift.
import { Wd, art, ez, lerp, look, mineW, pk, sayT, tagT } from './mine.js';
export async function build({ dur = 4.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 2.37
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 1.67) / 2), y = lerp(60, 1560, k); look(g, 470, lerp(-60, 1440, k), 1.15, () => mineW(g, t, { lift: y })); tagT(g, 'పెద్ద లిఫ్ట్', 760, 1100, 440, 860, '#fff', pk(t, 1.97), 60); }, items: [sayT('1. లోపలికి దిగడం', 0, 5.5, 0.27, '#e01b1b')] });
}
