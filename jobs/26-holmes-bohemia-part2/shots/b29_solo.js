// Aralo Irene solo photo oka uttaram: in the shelf, her solo photo and a letter.
import { Wd, letterP, photoI, salon, say, show, winP } from './holmes.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => salon(st), cam: [2.9, 9.4, 8.4], items: [{ o: winP(2.0, true), at: [-1.5, 4.1, -3.15] }, { o: photoI(1.35), at: [1.7, 4.5, -3.2], hide: 0.99 }, { o: photoI(1.75), at: [-.75, 3.3, .8], pop: 0.97, rot: .05, sway: [.04, 6] }, { o: letterP(1.6), at: [.85, 3.0, 1.0], pop: 2.37, rot: -.08, sway: [.04, 7] }, say('SOLO PHOTO!', 0, 5.55, 1.47, '#8338ec', { hide: 2.37 }), say('AND A LETTER!', 0, 5.55, 2.39, '#e01b1b')], shake: [1.02] });
}
