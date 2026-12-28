// Maa baabai ki stool ekkitene kallu tirugutaayi: Baabai gets dizzy just on a stool.
import { HOLD, Wd, dizzy, flat, homeS, say, show, stoolP } from './burjw.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['babai', 0, 2.5, [[0, 'dot worried flat OPEN'], [2.13, 'shock worried wavy HOLD +sweat']], { z: 1.1, y: 1.5, bob: .03, jit: .02 }]], items: [{ o: stoolP(1.25), at: [0, .8, 1.0] }, { o: dizzy(1.5), at: [0, 4.05, 1.3], pop: 2.21, sway: [.12, 8] }, say('ONLY A STOOL!', 0, 5.65, 1.13, '#2f7fd0', { hide: 2.13 }), say('SO DIZZY...', 0, 5.65, 2.23, '#e01b1b')] });
}
