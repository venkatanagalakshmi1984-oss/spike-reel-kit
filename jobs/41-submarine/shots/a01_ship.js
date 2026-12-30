// Maamoolu oda munigite edupu: when a normal ship sinks there is crying.
import { Wd, sadShip, say, show, tearP, topS, watG } from './sub.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => topS(st), cam: [3.0, 9.6, 8.4], items: [{ o: sadShip(3.0), at: [0, 4.0, .5], rot: -.12, mv: [[0.40, 2.40, [.1, 3.1, .5]]] }, { o: watG(5.4, 7), at: [0, .4, 1.0] }, ...[-1, 1, -.4].map((x, i) => ({ o: tearP(.2), at: [x * .9, 4.3, 1.2], pop: 1.60 + i * .1, bob: [.2, 7 + i] })), say('A SHIP SINKS...', 0, 5.8, 0.10, '#2f7fd0', { hide: 1.60 }), say('CRYING!', 0, 5.8, 1.64, '#e01b1b')] });
}
