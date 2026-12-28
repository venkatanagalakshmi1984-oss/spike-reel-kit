// Mantalu mantalu: fire, fire, the room fills with smoke.
import { HOLD, Wd, panelP, salon, say, show, steam, winP } from './holmes.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = steam(stage.scene, 34, '#e6e2dc', .75);
  return show(stage, dur, { set: st => salon(st), cam: [2.9, 9.4, 8.5], who: [['irene', 0, 3.2, 'shock worried shout HOLD +sweat', { z: .8, jit: .03, bob: .14, f: 14 }]], items: [{ o: winP(2.0, true), at: [-1.5, 4.1, -3.1] }, { o: panelP(2.15), at: [1.7, 4.6, -3.1] }, say('FIRE! FIRE!', 0, 5.6, 0.13, '#e01b1b', { pulse: [.05, 16] })], f: t => S(t, .75, 0, .4, 1.5, 3.4, 1.7), shake: .02 });
}
