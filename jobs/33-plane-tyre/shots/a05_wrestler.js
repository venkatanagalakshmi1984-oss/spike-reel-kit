// Endukante adi tyre kaadu pahilwaan: because it is not a tyre, it is a wrestler.
import { Wd, dumbbell, gymS, limbsOn, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => gymS(st), cam: [3.0, 9.7, 8.4], items: [{ o: limbsOn(tyreGuy(2.3, 'new', 'happy'), 2.3, 'up'), at: [0, 2.9, .6], hop: [.08, 9] }, { o: dumbbell(3.4), at: [0, 4.2, .8], pop: 2.05, hop: [.08, 9] }, say('NOT A TYRE...', 0, 5.75, 0.90, '#2f7fd0', { hide: 2.05 }), say('A WRESTLER!', 0, 5.75, 2.10, '#e01b1b')], shake: [[2.15, .1]] });
}
