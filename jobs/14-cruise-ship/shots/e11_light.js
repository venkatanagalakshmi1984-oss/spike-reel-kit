// Pai antastulu maatram veelainanta telikagaa kadataaru: the top floors float like feathers.
import { TOP, Wd, cutSea, feather, front, say, show } from './cruise.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 1.9);
  return show(stage, dur, { set: 'none', cam: [3.3, 9.8, 9], items: [{ o: front(3.0, 'calm'), at: [0, 2.2, 0], bob: [.05, 3] }, ...[[-1.4, 4.4], [1.4, 4.9], [-1.1, 5.4]].map(([x, y], i) => ({ o: feather(1.0), at: [x, y, .8], pop: 1.03 + i * .15, bob: [.25, 3 + i], sway: [.3, 3] })), say('TOP = LIGHT', 0, 6.2, 1.65, '#1f9d4d')], f: t => w(t) });
}
