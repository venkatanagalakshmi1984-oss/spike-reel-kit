// Maa baabai sariggaa akkade nilabadi selfie teesukunnaadu: Baabai stops in the doorway for a selfie.
import { Wd, burst, heart, mall, phoneS, say, show } from './doors.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); d.userData.open(1); const fl = burst(scene, 50, '#ffffff', .1);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.8, 9], who: [['babai', -1.9, 3.0, [[0, 'happy up grin ONE'], [1.35, 'smug smug smirk PUSH'], [1.85, 'happy smug grin PUSH']], { z: 1.4, mv: [[0, 0.80, -.4]] }]], items: [{ o: phoneS(.75), at: [1.0, 2.75, 1.6], pop: 1.50 }, { o: heart(.6), at: [1.0, 4.1, 1.6], pop: 2.20, bob: [.15, 6] }, say('SELFIE!', 0, 5.5, 1.85, '#ffd23c')], f: t => fl(t, 2.10, [.9, 3.1, 1.9], 2.2) });
}
