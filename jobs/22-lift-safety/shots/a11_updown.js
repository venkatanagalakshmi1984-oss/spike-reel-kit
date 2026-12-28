// Lift paiki velte baruvu kindaki: the lift goes up, the weight goes down.
import { Wd, arrow2, cwt, liftB, ropeV, say, shaftS, show } from './lift.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shaftS(st, false), cam: [3.0, 9.8, 8.8], items: [{ o: ropeV(3.6, .13), at: [-.8, 4.6, .3] }, { o: ropeV(3.6, .13), at: [.8, 4.6, .3] }, { o: liftB(1.4, 'happy'), at: [-.95, 2.7, .5], mv: [[0.08, 1.53, [-.95, 4.1, .5]]] }, { o: cwt(1.2, 'calm'), at: [.95, 4.3, .5], mv: [[0.08, 1.53, [.95, 2.8, .5]]] }, { o: arrow2(.8, '#1f9d4d'), at: [-.95, 2.3, 1.0], rot: Math.PI / 2, pop: 0.33 }, { o: arrow2(.8, '#e01b1b'), at: [.95, 4.55, 1.0], rot: -Math.PI / 2, pop: 1.03 }, say('UP... AND DOWN!', 0, 5.95, 0.33, '#ffd23c')], f: (t, { I }) => [0, 1].forEach(i => { const b = I[i + 2].g.position.y + .6, h = 6.8 - b; I[i].g.scale.y = h / 3.6; I[i].g.position.y = b + h / 2; }) });
}
