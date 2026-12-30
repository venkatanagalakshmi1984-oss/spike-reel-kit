// Neellu bayatiki, submarine paiki: water out, submarine up.
import { Wd, clamp01, deepS, say, show, subX } from './sub.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = subX(3.7, { k0: 1, push: true });
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.6, 8.3], items: [{ o: X, at: [0, 2.9, .5], mv: [[1.10, 2.40, [0, 4.0, .5]]] }, say('WATER GOES OUT', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.12 }), say('SUBMARINE GOES UP!', 0, 5.75, 1.16, '#1f9d4d')], f: t => X.userData.set(1 - clamp01((t - 0.00) / 2.2)) });
}
