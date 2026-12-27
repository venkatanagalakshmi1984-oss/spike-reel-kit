// Migilina mukkalani machine lo mettagaa rubbutaaru: bits fall into a grinder with a stone wheel.
import { CHOC, Wd, bean, factory, grinder, say, show } from './choco.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = grinder(3.5, CHOC, 'happy');
  return show(stage, dur, { set: 'factory', cam: [3.0, 9.8, 8.9], items: [{ o: G, at: [0, 3.05, .4], jit: .008 }, ...[0, 1, 2, 3, 4].map(i => ({ o: bean(.42, null, '#5a2f18'), at: [-.8 + i * .4, 7, .7], mv: [[0.23 + i * .13, 0.68 + i * .13, [-.7 + i * .35, 3.45, .7], 'in']], hide: 0.70 + i * .13 })), say('GRIND', 0, 5.75, 2.28, '#4a4f57')], f: t => G.userData.turn(t) });
}
