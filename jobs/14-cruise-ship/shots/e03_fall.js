// Idi neellalo padipodaa ani: he imagines the tall ship falling over.
import { Wd, clamp01, cloudy, liner, sea, show } from './cruise.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'sea', cam: [3.0, 10, 9.2], who: [['tata', -1.15, 2.8, 'wide worried - THINK', { z: 1.8 }]], items: [{ o: cloudy('', 2.7), at: [.55, 5.0, .6], pop: 0.03 }, { o: liner(1.7, 'shout'), at: [.6, 5.0, .9], pop: 0.13, mv: [[0.71, 1.33, [.75, 4.85, .9]]] }], f: (t, { I }) => { I[1].g.rotation.z = -1.35 * Wd.ease(clamp01((t - 0.68) / .6)); } });
}
