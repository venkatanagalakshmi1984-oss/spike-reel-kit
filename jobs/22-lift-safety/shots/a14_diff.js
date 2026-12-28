// Tedaa maatrame laagutundi: it pulls only the difference.
import { Wd, arrow2, cwt, flat, liftB, say, scaleP, show } from './lift.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.8, 8.8], items: [{ o: scaleP(3.4), at: [0, 3.55, .4], rot: .08 }, { o: liftB(1.25, 'happy'), at: [-1.2, 2.6, .6] }, { o: cwt(1.05, 'calm'), at: [1.2, 2.85, .6] }, { o: arrow2(.7, '#e01b1b'), at: [1.2, 4.35, .9], rot: -Math.PI / 2, pop: 0.20, bob: [.1, 10] }, say('ONLY THE DIFFERENCE', 0, 5.7, 0.43, '#1f9d4d')] });
}
