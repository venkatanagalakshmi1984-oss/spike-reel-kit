// Ante, Chennai velle railu, Mumbai daariloki: and the Chennai train goes on the Mumbai line.
import { Wd, clamp01, flat, pointsP, say, show } from './trn.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const Q = pointsP(3.5, { names: true });
  return show(stage, dur, { set: ['flat', '#bfe8a8', '#6dbb58', false], cam: [2.9, 9.8, 8.7], items: [{ o: Q, at: [0, 2.7, .4] }, say('CHENNAI TRAIN...', 0, 5.85, 0.67, '#2f7fd0', { hide: 1.63 }), say('ON THE MUMBAI LINE!', 0, 5.85, 1.67, '#e01b1b')], f: t => Q.userData.set(1.001 + clamp01((t - -0.23) / 3.7)) });
}
