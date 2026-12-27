// Adi antundi, hello baabai, laddoo baagundaa: the camera greets Baabai, who freezes with a laddu.
import { Wd, camFront, dark, laddu, say, show } from './cctv.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.8, 8.8], who: [['babai', -.6, 3.0, [[0, 'happy smug grin OPEN'], [1.00, 'shock worried open OPEN +sweat']], { z: 1.5 }]], items: [{ o: laddu(.6), at: [-1.46, 2.14, 1.7] }, { o: laddu(.6), at: [.26, 2.14, 1.7] }, { o: camFront(1.8, 'happy'), at: [.85, 4.1, .8], sway: [.08, 7], mood: [[0, 'smug'], [1.00, 'happy']] }, say('HELLO BABAI!', 0, 5.75, 1.00, '#1f9d4d', { hide: 1.95 }), say('TASTY LADDU?', 0, 5.75, 2.00, '#ff7a1a')], shake: [1.05], f: (t, { I }) => I[2].u.on(1) });
}
