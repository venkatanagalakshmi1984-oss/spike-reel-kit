// Tyre meeda gaadulu enduku: why the grooves on the tyre.
import { Wd, arrow2, flat, grooP, say, show } from './ptyre.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.4, 8.5], items: [{ o: grooP(2.3), at: [0, 2.9, .5] }, ...[-1.55, 1.55].map((x, i) => ({ o: arrow2(.7, '#e01b1b'), at: [x, 3.0, .9], rot: i ? Math.PI : 0, pop: 0.80, bob: [.05, 9] })), say('WHY THE LINES?', 0, 5.7, 0.84, '#8338ec')] });
}
