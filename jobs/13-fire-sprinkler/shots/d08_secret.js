// Asalu secret paikappu meeda undi: look up at the ceiling.
import { ROOF, Wd, arrow2, head, office, say, show } from './sprink.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage);
  return show(stage, dur, { set: 'none', cam: [3.4, 10, 9], who: [['guy', -1.0, 2.7, [[0, 'dot up smile hips'], [1.05, 'wide up open ONE']], { z: 1.5 }]], items: [{ o: head(1.0), at: [.6, ROOF, .4] }, { o: arrow2(1.3), at: [.6, 3.4, .8], rot: 1.57, pop: 1.05, bob: [.25, 9] }, say('SECRET UP THERE', 0, 2.55, 1.70, '#ffd23c', { hide: 99 })] });
}
