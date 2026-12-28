// Digagaane poga enduku: why smoke as soon as it lands.
import { Wd, jetP, runS, say, show, smokeP } from './ptyre.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.6, 8.5], items: [{ o: jetP(3.4, 'worry', { gear: 1 }), at: [.1, 2.75, .5], jit: .012 }, { o: smokeP(1.3), at: [-1.2, 2.1, .9], pop: 0.65, grow: [0.70, 1.50, .7, 1.1] }, { o: smokeP(1.0), at: [-.2, 2.0, .95], pop: 0.75 }, say('WHY THE SMOKE?', 0, 5.7, 0.70, '#8338ec')] });
}
