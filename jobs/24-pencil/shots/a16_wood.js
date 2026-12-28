// Ippudu chekka vantu: now it is the turn of the wood.
import { REACH, Wd, say, show, slatS, yard } from './pencil.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 8.7], who: [['worker', -1.0, 2.9, 'happy up grin REACH', { z: 1.1 }]], items: [{ o: slatS(2.1, 'happy'), at: [.62, 3.3, .8], pop: 0.70, hop: [.06, 9] }, say('WOOD\'S TURN', 0, 5.7, 0.79, '#8a6a44')] });
}
