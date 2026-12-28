// Maa baabai scooter chinna mekuke puncture: Baabai's scooter got a puncture from a small nail.
import { HOLD, Wd, nailP, runS, say, scootP, show } from './ptyre.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [2.9, 9.8, 8.8], who: [['babai', -1.15, 2.8, [[0, 'happy up smile hips'], [1.70, 'shock worried open HOLD +sweat']], { z: 1.1 }]], items: [{ o: scootP(2.5, '#2a9d8f', false, 'happy'), at: [.55, 1.75, .8], hide: 1.75 }, { o: scootP(2.5, '#2a9d8f', true, 'sad'), at: [.55, 1.65, .8], pop: 1.75 }, { o: nailP(.24), at: [1.35, .75, 1.1], rot: Math.PI, pop: 0.98 }, say('ONE SMALL NAIL...', 0, 5.7, 1.00, '#2f7fd0', { hide: 1.78 }), say('PUNCTURE!', 0, 5.7, 1.82, '#e01b1b')], shake: [1.85] });
}
