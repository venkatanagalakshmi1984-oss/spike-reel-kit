// Kinda tea vachindi ante: if tea has come down below.
import { Wd, say, show, siteS, teaP } from './crane.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => siteS(st), cam: [2.9, 9.5, 8.4], who: [['worker', -.8, 2.9, 'happy up shout wave', { z: 1.1 }]], items: [{ o: teaP(1.3), at: [.95, 2.4, 1.0], pop: 0.37, bob: [.06, 6] }, say('TEA IS HERE!', 0, 5.65, 0.47, '#1f9d4d')] });
}
