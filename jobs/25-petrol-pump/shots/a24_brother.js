// Maa tammudikaite padisaarlu cheppaali: my brother must be told ten times.
import { Wd, clamp01, counter, homeS, say, show } from './pump.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.5, .9, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.6], who: [['amma', -.95, 2.9, 'wide angry shout OPEN', { z: 1.1, jit: .015 }], ['guy', .95, 2.8, 'happy up smile hips', { z: 1.2 }]], items: [{ o: C, at: [0, 4.35, .8] }, say('TELL HIM 10 TIMES!', 0, 5.7, 1.03, '#e01b1b')], f: t => C.userData.set(String(Math.min(10, 1 + Math.floor(clamp01((t - 0.23) / 1.4) * 9.99)))) });
}
