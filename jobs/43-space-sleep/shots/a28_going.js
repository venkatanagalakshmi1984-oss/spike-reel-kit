// Nenu podugu avvadaaniki space ki veltunnaa: I am going to space to become taller.
import { Wd, astroP, say, show, spaceS, suitC } from './spc.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => spaceS(st), cam: [2.9, 9.5, 8.2], items: [{ o: astroP(2.3, 'guy', 'h', 'up'), at: [-.4, 2.9, .6], mv: [[0.13, 2.13, [-.2, 3.7, .6]]], sway: [.12, 3] }, { o: suitC(1.0), at: [1.1, 2.7, .7], mv: [[0.13, 2.13, [1.2, 3.3, .7]]], sway: [.2, 4] }, say('"TO GET TALLER', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.07 }), say('I AM OFF TO SPACE!"', 0, 5.7, 1.11, '#e01b1b')] });
}
