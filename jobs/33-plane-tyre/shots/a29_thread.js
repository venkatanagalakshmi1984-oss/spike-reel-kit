// Ippudu cheppu kante daarame ekkuva: now there is more thread than slipper.
import { Wd, flat, say, show, slipP } from './ptyre.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.4, 8.3], items: [{ o: slipP(3.3, 30), at: [0, 2.9, .5], sway: [.05, 7] }, say('MORE THREAD', 0, 5.7, 0.27, '#8338ec', { hide: 0.67 }), say('THAN SLIPPER!', 0, 5.7, 0.71, '#e01b1b')], shake: [1.07] });
}
