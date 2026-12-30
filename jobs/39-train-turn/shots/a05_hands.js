// Aayana chetilo undedi, vegam, brake, horn: in his hands are speed, brake and horn.
import { Wd, clamp01, flat, hornP, leverP, say, show, speedO, waveH } from './trn.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const V = speedO(1.6);
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.7, 8.4], items: [{ o: V, at: [-.95, 4.0, .5], pop: 1.33 }, { o: leverP(1.35), at: [.98, 3.85, .5], pop: 2.03 }, { o: hornP(1.7), at: [-.2, 2.45, .7], pop: 2.67 }, { o: waveH(.7), at: [1.15, 2.45, .7], pop: 2.83, pulse: [.12, 12] }, say('IN HIS HANDS:', 0, 5.75, 0.13, '#2f7fd0', { hide: 1.35 }), say('SPEED', 0, 5.75, 1.39, '#1f9d4d', { hide: 1.99 }), say('BRAKE', 0, 5.75, 2.03, '#e01b1b', { hide: 2.63 }), say('HORN!', 0, 5.75, 2.67, '#8338ec')], shake: [2.73], f: t => V.userData.set(clamp01((t - 1.33) / 1.2) * .8) });
}
