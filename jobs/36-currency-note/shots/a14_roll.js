// Aa paper tayaarayyetappude: while that paper is being made.
import { Wd, facS, rollP, say, show } from './note.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => facS(st), cam: [2.9, 9.6, 8.5], items: [{ o: rollP(3.4, 'happy'), at: [0, 2.9, .8], jit: .012 }, say('WHILE MAKING THE PAPER', 0, 5.7, 0.77, '#2f7fd0')] });
}
