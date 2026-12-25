// Sprinkler kinda mancham vesaadu: he puts his cot right under the sprinkler.
import { ROOF, Wd, cot, head, office, show } from './sprink.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage);
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 9.2], who: [['tata', -1.2, 3.0, 'happy up - PUSH', { z: 1.8 }]], items: [{ o: head(1.0, { mood: 'worry' }), at: [.4, ROOF, .4] }, { o: cot(2.8), at: [4, 1.6, 1], mv: [[0.13, 0.83, [.5, 1.6, 1], 'out']] }], shake: [0.83] });
}
