// Kaani aa velugu mana kantiki kanipinchadu: the light passes the human eye, which sees nothing.
import { T, Wd, beam, cross, dark, eyeBig, say, show, torch } from './cctv.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = beam([-1.7, 2.6], [1.8, 3.9], .12, .75, '#ff4a78', .4); scene.add(b);
  return show(stage, dur, { set: st => dark(st, false), cam: [3.1, 9.6, 8.8], items: [{ o: torch(1.5), at: [-1.15, 2.5, .9], rot: Math.PI + .36 }, { o: eyeBig(2.2), at: [.85, 4.1, .6], pop: 1.10 }, { o: cross(1.15), at: [.85, 4.1, 1], pop: 1.60 }, say("EYES CAN'T SEE", 0, 5.8, 1.60, '#e01b1b')], shake: [1.65], f: t => b.userData.k(.32 + .1 * Math.sin(t * 9)) });
}
