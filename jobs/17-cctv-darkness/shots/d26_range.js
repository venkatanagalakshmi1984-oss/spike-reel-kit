// Kaani aa velugu cherinanta doorame cheekatlo kanipistundi: inside the beam you are visible; further away it is black.
import { Wd, arrow2, beam, camFront, muzzy, say, show, street } from './cctv.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = beam([-1.4, 4.6], [.05, .7], .12, 1.25, '#ff6a86', .2); scene.add(b);
  return show(stage, dur, { set: st => street(st), cam: [2.9, 10, 9.1], who: [['guy', -.15, 2.9, 'happy up grin wave', { z: 1.2 }]], items: [{ o: camFront(1.2, 'happy'), at: [-1.45, 4.85, .7] }, { o: muzzy(1.05, '#0a0d1e'), at: [1.5, 1.6, .8] }, say('LIGHT ENDS HERE', 0, 5.95, 1.60, '#e01b1b'), { o: arrow2(.9), top: 1, at: [1.0, 3.9, 1.5], rot: -1.57, pop: 1.70, bob: [.15, 9] }], f: (t, { I }) => { I[0].u.on(1); b.userData.k(.34 + .06 * Math.sin(t * 8)); } });
}
