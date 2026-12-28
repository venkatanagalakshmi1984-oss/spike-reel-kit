// Vela kilometerlu kaavaalane parichaaru: laid on purpose for thousands of kilometres.
import { Wd, alongS, clamp01, counter, say, show, tick } from './rail.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.7, 1.1, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => alongS(st), cam: [3.0, 9.8, 8.4], items: [{ o: C, at: [0, 4.3, .8] }, { o: tick(1.4), at: [0, 2.6, 1.0], pop: 2.16 }, say('THOUSANDS OF KM', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.42 }), say('ON PURPOSE!', 0, 5.75, 1.48, '#1f9d4d')], f: t => C.userData.set(Math.round(9999 * clamp01((t - 0.10) / 1.3)) + ' KM') });
}
