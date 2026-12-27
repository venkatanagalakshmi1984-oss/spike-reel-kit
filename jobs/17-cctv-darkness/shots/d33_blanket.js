// Marnaadu raatri baabai nalla duppati kappukuni vachaadu: next night a black blanket walks to the fridge.
import { Wd, blanket, camFront, dark, fridge2, say, show } from './cctv.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.8, 9], items: [{ o: fridge2(2.3, false), at: [1.25, 2.1, .2] }, { o: blanket(2.2, true), at: [-3.2, 1.6, 1.3], mv: [[0, 2.50, [-.5, 1.6, 1.3], 'lin']], sway: [.07, 9], hop: [.08, 9] }, { o: camFront(1.0, 'smug'), at: [-1.4, 4.9, .5] }, say('INVISIBLE PLAN', 0, 5.95, 1.30, '#4a4f57')], f: (t, { I }) => I[2].u.on(1) });
}
