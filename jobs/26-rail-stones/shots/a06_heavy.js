// Mundu baruvu sangati vandala tannula railu baruvu: first the weight, a train weighs hundreds of tons.
import { Wd, alongS, sackT, say, show, trainF } from './rail.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => alongS(st), cam: [3.0, 9.8, 8.5], items: [{ o: trainF(2.6, 'happy'), at: [0, 2.7, .3], grow: [0.09, 1.63, .55, 1] }, { o: sackT(1.3, '100s t'), at: [0, 7, 1.0], mv: [[1.43, 1.93, [0, 4.55, 1.0], 'in']] }, say('THE WEIGHT', 0, 5.8, 0.33, '#2f7fd0', { hide: 1.45 }), say('HUNDREDS OF TONS!', 0, 5.8, 2.03, '#e01b1b')], shake: [[1.95, .11]] });
}
