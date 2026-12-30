// Paiki velle mettu manalni mostundi: the step going up carries us.
import { Wd, arrow2, mallS, say, show, stepG } from './esc.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.2], who: [['guy', -.1, 1.75, 'happy up grin UP', { z: 1.2, y: 3.12 }]], items: [{ o: stepG(2.5, 'happy'), at: [-.05, 2.5, .8], hop: [.05, 7] }, { o: arrow2(1.0, '#1f9d4d'), at: [1.4, 3.6, .9], rot: Math.PI / 2, pop: 0.43, bob: [.12, 7] }, say('GOING UP: CARRIES US', 0, 5.65, 0.49, '#1f9d4d')] });
}
