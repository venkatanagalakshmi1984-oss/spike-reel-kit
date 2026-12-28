// Maa chelli challati samosaani microwave lo pettindi: my sister puts a cold samosa in the microwave.
import { REACH, Wd, kitS, micro, samosa, say, show } from './micro.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => kitS(st), cam: [2.9, 9.9, 9.1], who: [['pinni', -1.1, 2.8, 'happy up grin REACH shirt:#ffb703', { z: 1.2 }]], items: [{ o: micro(2.3, 'happy'), at: [.75, 2.55, .4] }, { o: samosa(.85, 'sad'), at: [-.3, 3.5, 1.4], mv: [[1.50, 2.20, [.5, 2.55, .9], 'in']] }, say('COLD SAMOSA', 0, 5.75, 0.68, '#2f7fd0')] });
}
