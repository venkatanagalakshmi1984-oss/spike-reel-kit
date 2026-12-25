// Greeku engineer Heron automatic gudi talupulu design chesaadu: Heron shows his temple drawing and the doors open.
import { REACH, Wd, clamp01, desert, say, show, temple } from './doors.js';
export async function build({ dur = 4.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = temple(3.3);
  return show(stage, dur, { set: 'desert', cam: [3.0, 10, 9], who: [['guy', -1.2, 3.0, [[0, 'half smug smirk hips hairc:#d9d5ca shirt:#fbfaf4'], [1.66, 'happy up grin REACH hairc:#d9d5ca shirt:#fbfaf4']], { z: 1.6 }]], items: [{ o: T, at: [.65, 3.1, 0] }, say('HERON, GREEK ENGINEER', 0, 5.9, 0.98), say('AUTO DOORS!', .2, 5.0, 2.32, '#1f9d4d', { w: 2.6 })], f: t => T.userData.open(Wd.ease(clamp01((t - 1.83) / .7))) });
}
