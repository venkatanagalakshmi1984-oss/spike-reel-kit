// The lifts also move inside them.
import { Wd, art, landT, look, pk, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.20 ding 1.40
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 760, 1.5, () => { landT(g); statT(g, 540, 1190, .88, { core: 1, lift: t * .4, a: .16 }); }, 800); tagT(g, 'లిఫ్ట్', 880, 760, 640, 700, '#ffd23c', pk(t, 0.20), 74); }, items: [sayT('లిఫ్టులు కూడా లోపలే!', 0, 5.5, 0.30, '#1f9d4d')] });
}
