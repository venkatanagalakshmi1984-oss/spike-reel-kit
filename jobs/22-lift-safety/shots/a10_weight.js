// Aa taallaki atuvaipu oka pedda baruvu velaadutundi: a big weight hangs on the other side.
import { Wd, cwt, liftB, pulley, ropeV, say, shaftS, show } from './lift.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shaftS(st, false), cam: [3.0, 9.8, 8.8], items: [{ o: ropeV(1.6, .13), at: [-.8, 3.75, .3] }, { o: ropeV(1.6, .13), at: [.8, 3.75, .3] }, { o: pulley(1.7, 'happy'), at: [0, 4.5, .5] }, { o: liftB(1.4, 'happy'), at: [-.95, 2.6, .5] }, { o: cwt(1.2, 'smug'), at: [.95, 2.6, .5], pop: 1.13 }, say('BIG WEIGHT', 0, 6.1, 1.84, '#e01b1b')], shake: [1.23] });
}
