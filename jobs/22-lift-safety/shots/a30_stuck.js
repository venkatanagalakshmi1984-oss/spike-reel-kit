// Lift madhyalo aagite talupulu laagakandi: if the lift stops midway, do not pull the doors.
import { T, Wd, flat, handP, liftDoor, line, pic, say, show } from './lift.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.8, 8.7], items: [{ o: liftDoor(2.4, '3', 'worry'), at: [0, 2.95, .3], jit: .01 }, { o: handP(.9), at: [-1.45, 2.6, .9], rot: -1.1, pop: 1.63 }, { o: handP(.9), at: [1.45, 2.6, .9], rot: 1.1, pop: 1.63 }, { o: pic(400, 400, 1.7, g => { for (const [k, c] of [[100, '#fff'], [62, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 2.6, 1.2], pop: 2.13 }, say('LIFT STUCK?', 0, 5.75, 0.33, '#ffd23c', { hide: 1.63 }), say('DON\'T PULL DOORS!', 0, 5.75, 1.68, '#e01b1b')], shake: [2.13] });
}
