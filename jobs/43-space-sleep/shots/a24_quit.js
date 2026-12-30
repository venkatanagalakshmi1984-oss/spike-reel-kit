// Idi vini maa baabai tappukunnaadu: hearing this Baabai backed out.
import { Wd, isS, say, show, talk } from './spc.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.3, 8.1], who: [['babai', 0, 2.8, [[0, 'shock worried open PRAY +sweat'], [0.80, 'shock worried grin OPEN +sweat']], { z: 1.0, mv: [[1.00, 1.70, 3.2]] }]], items: [{ o: talk('NO THANKS!', 1.9), at: [-.3, 4.4, 1.1], pop: 0.70 }, say('BABAI RUNS AWAY!', 0, 5.6, 0.60, '#e01b1b')] });
}
