// Aa velugu velli baabai pottaki tagili: the light flies to Baabai's belly.
import { Wd, boom, camFront, dark, radio, say, show } from './cctv.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio(scene, 5, '#ff3b6b');
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.8, 8.9], who: [['babai', 1.0, 3.1, [[0, 'happy smug grin BELLY'], [1.90, 'shock up open BELLY']], { z: 1.3 }]], items: [{ o: camFront(1.5, 'happy'), at: [-1.15, 4.6, .6] }, { o: boom('TAP!', 1.0), at: [1.05, 1.75, 1.9], pop: 1.90 }, say('GO!', -1.1, 5.85, 0.60, '#e01b1b', { w: 1.5 })], shake: [1.90], f: (t, { I }) => { I[0].u.on(1); r(t, 1, [-1.0, 4.1, 1.2], [.85, 1.75, 1.5], .3, .9, 1.1); } });
}
