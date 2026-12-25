// Ante idi makeup kaadu, gym powder: a powder box is crossed out; the gym tin slams down.
import { Wd, compact, cross, flat, say, show, tick, tin } from './tyre.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3ef', '#ff9dc0'], cam: [3.1, 9.8, 9], items: [{ o: compact(1.8), at: [-1.0, 3.2, .5], pop: 0.23, sway: [.06, 8] }, { o: cross(2.1), at: [-1.0, 3.2, 1], pop: 1.13 }, { o: tin(2.0), at: [1.0, 8, .8], mv: [[1.63, 1.93, [1.0, 3.2, .8], 'in']] }, say('MAKEUP?', -.95, 5.2, 0.78), { o: tick(1.2), at: [1.35, 1.95, 1.6], pop: 2.08 }], shake: [[1.93, .1]] });
}
