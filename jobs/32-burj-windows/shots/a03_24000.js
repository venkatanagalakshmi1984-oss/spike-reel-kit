// Mari iravai naalugu vela kitikeelu tudavaalante: and if you had to clean 24,000 windows.
import { HOLD, Wd, clamp01, counter, glassS, say, show } from './burjw.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.9, 1.2, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => glassS(st, 1), cam: [3.0, 9.8, 8.6], who: [['babai', 0, 2.6, 'shock worried wavy HOLD +sweat', { z: 1.4, jit: .014 }]], items: [{ o: C, at: [0, 4.2, .9] }, say('24,000 WINDOWS?!', 0, 5.75, 1.78, '#e01b1b')], shake: [1.83], f: t => C.userData.set(String(Math.round(24000 * clamp01((t - 0.63) / 1.3)))) });
}
