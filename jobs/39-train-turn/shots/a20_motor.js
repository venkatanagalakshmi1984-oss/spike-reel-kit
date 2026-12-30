// Oka motor vaatini konchem pakkaki jaruputundi, tak: a motor slides them a little, tak.
import { Wd, boom, clamp01, flat, pointsP, say, show } from './trn.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const Q = pointsP(3.5, { motor: true });
  return show(stage, dur, { set: ['flat', '#bfe8a8', '#6dbb58', false], cam: [3.0, 9.6, 8.0], items: [{ o: Q, at: [.2, 3.35, .4] }, { o: boom('TAK!', 1.4), at: [-.85, 3.6, .9], pop: 2.85 }, say('A MOTOR', 0, 5.7, 0.31, '#2f7fd0', { hide: 1.13 }), say('PUSHES THEM A BIT', 0, 5.7, 1.17, '#8338ec', { hide: 2.79 }), say('TAK!', 0, 5.7, 2.85, '#e01b1b')], shake: [2.88], f: t => Q.userData.set(clamp01((t - 2.73) / .14)) });
}
