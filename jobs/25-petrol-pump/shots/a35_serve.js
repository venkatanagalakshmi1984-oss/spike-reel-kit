// Naayanamma vaddistoone undi ee pump aagadu: Naayanamma keeps serving, this pump will not stop.
import { HOLD, REACH, T, Wd, homeS, ladle, plateF, say, show } from './pump.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['amma', -.95, 3.0, 'happy up grin REACH hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.0 }], ['tata', .95, 3.0, 'shock worried - HOLD +sweat', { z: .9, jit: .012 }]], items: [{ o: plateF(2.0), at: [.7, .9, 1.5] }, { o: ladle(1.3), at: [.2, 2.55, 1.4], sway: [.25, 9] }, say('SHE KEEPS SERVING', 0, 5.65, 0.23, '#2f7fd0', { hide: 1.43 }), say('THIS PUMP WON\'T STOP!', 0, 5.65, 1.49, '#e01b1b')], shake: [2.23] });
}
