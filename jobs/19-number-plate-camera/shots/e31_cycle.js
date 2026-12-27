// Taatayya tana paata cycle ki number plate pettaadu: Taatayya fits a number plate on his old bicycle.
import { TATA, Wd, cycle, plateP, say, show, yard } from './plate.js';
export async function build({ dur = 4.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 9], who: [['tata', -1.25, 2.7, [[0, 'happy smug - THINK'], [2.97, 'happy up - PUSH']], { z: 1.5 }]], items: [{ o: cycle(2.9, null), at: [.55, 2.35, .8] }, { o: plateP(.95, null, 'TATA 1'), at: [3, 5, 1.4], mv: [[2.97, 3.42, [-.45, 2.55, 1.4], 'in']] }, say('OLD CYCLE', 0, 5.6, 2.12, '#1f9d4d', { hide: 3.37 }), say('NEW PLATE!', 0, 5.6, 3.42, '#ffd23c')], shake: [3.42] });
}
