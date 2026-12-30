// Malupulo bayati chakram laavu vaipu, lopali chakram sannam vaipu nadustaayi: on a bend the outer wheel runs on its fat side, the inner on its thin side.
import { Wd, arrow2, axleP, clamp01, say, show, skyS } from './trn.js';
export async function build({ dur = 4.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = axleP(3.7);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.5, 8.3], items: [{ o: X, at: [0, 3.0, .5] }, { o: arrow2(.6, '#e01b1b'), at: [1.1, 4.5, .8], rot: -Math.PI / 2, pop: 0.77, bob: [.1, 8] }, { o: arrow2(.6, '#1f9d4d'), at: [-1.12, 4.45, .8], rot: -Math.PI / 2, pop: 2.37, bob: [.1, 8] }, say('ON A BEND...', 0, 5.7, 0.11, '#2f7fd0', { hide: 0.93 }), say('OUTER: FAT SIDE', 0, 5.7, 0.97, '#e01b1b', { hide: 2.63 }), say('INNER: THIN SIDE', 0, 5.7, 2.67, '#1f9d4d')], f: t => X.userData.set(clamp01((t - 0.37) / .8)) });
}
