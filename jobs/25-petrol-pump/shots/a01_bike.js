// Maa baabai bike lo petrol kottistunnaadu: Baabai fills petrol in his bike.
import { Wd, dispP, mbike, say, show, stationS } from './pump.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stationS(st), cam: [2.9, 9.8, 9.0], who: [['babai', -1.05, 3.0, 'happy up grin wave', { z: .9, bob: .08 }]], items: [{ o: mbike(2.7), at: [.45, 1.15, 1.3] }, { o: dispP(1.35, 'happy'), at: [1.25, 2.45, .3] }, say('FILL IT UP!', 0, 5.65, 0.50, '#e01b1b')] });
}
