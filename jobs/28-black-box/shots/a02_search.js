// Maa baabai nalla dabbaa kosam antaa vetikaadu: Baabai looks everywhere for a black box.
import { Wd, cabinS, flat, lens2, say, show } from './bbox.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cabinS(st), cam: [2.9, 9.8, 8.7], who: [['babai', -1.2, 3.0, [[0, 'dot worried flat THINK'], [1.47, 'wide up o ONE']], { z: 1.1, mv: [[0.47, 2.47, .7]] }]], items: [{ o: lens2(1.1), at: [-.2, 2.0, 1.4], mv: [[0.47, 2.47, [1.2, 2.2, 1.4]]] }, say('A BLACK BOX...?', 0, 5.7, 0.89, '#1c1612')] });
}
