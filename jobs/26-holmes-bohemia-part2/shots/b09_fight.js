// Irene bandi digagaane veedhilo godava: Irene steps down and a street fight starts.
import { HOLD, Wd, fightP, london, say, show } from './holmes.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.9, 9.8, 8.9], who: [['irene', -1.05, 3.0, [[0, 'happy up smile wave'], [1.75, 'shock worried open HOLD']], { z: .8 }]], items: [{ o: fightP(2.4), at: [.68, 3.1, 1.2], pop: 1.67, jit: .05, sway: [.12, 14] }, say('IRENE IS HOME', 0, 5.6, 0.37, '#8338ec', { hide: 1.67 }), say('STREET FIGHT!', 0, 5.6, 1.77, '#e01b1b')], shake: [[1.77, .08], [2.17, .06]] });
}
