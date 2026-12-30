// Padithene pacha signal, lekapote railu aagaalsinde: only then the green signal, or the train must stop.
import { Wd, say, show, sigP, skyS, trainF } from './trn.js';
export async function build({ dur = 4.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = sigP(1.35);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [-.95, 3.3, .5] }, { o: trainF(1.8, 'happy'), at: [.8, 2.9, .5], hide: 2.09 }, { o: trainF(1.8, 'worry'), at: [.8, 2.9, .5], pop: 2.09 }, say('ONLY IF IT IS RIGHT:', 0, 5.75, 0.11, '#2f7fd0', { hide: 0.97 }), say('GREEN SIGNAL!', 0, 5.75, 1.01, '#1f9d4d', { hide: 2.05 }), say('IF NOT: STOP!', 0, 5.75, 2.09, '#e01b1b')], shake: [3.13], f: t => G.userData.set(t > 1.01 && t < 2.09 ? 1 : 0) });
}
