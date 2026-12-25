// Aagu, ikkada manishi unnaadu, antaadu: the red watchman blocks the closing doors.
import { HOLD, Wd, beams, clamp01, guard, mall, say, show } from './doors.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); const b = beams(scene, -1.6, 1.6, 1.2, 4.2, 8, 1.0);
  return show(stage, dur, { set: 'none', cam: [3.1, 9.6, 8.6], who: [['babai', 0, 2.9, 'shock worried wavy HOLD +sweat', { z: .8 }]], items: [{ o: guard(1.9, 'shout', '#b3202c'), at: [0, 4.75, 1.4], jit: .03 }, say('STOP!', 0, 6.1, -0.01, '#e01b1b')], shake: [[0.03, .08], 1.11], f: t => { b(t, 1); d.userData.open(.55 - .1 * clamp01(t / .3)); } });
}
