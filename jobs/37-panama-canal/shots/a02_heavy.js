// Vela tannula oda, adi koodaa kaallu lekundaa: a ship of thousands of tonnes, and without legs.
import { Wd, legsX, redX, say, seaV, shipS, show, watF } from './canal.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaV(st, 960), cam: [3.0, 9.7, 8.5], items: [{ o: shipS(3.5, 'smug'), at: [0, 2.85, .5], bob: [.06, 4] }, { o: watF(6, 1.6), at: [0, 1.25, .8] }, { o: legsX(1.0), at: [0, 1.75, 1.0], pop: 1.83 }, { o: redX(.75), at: [0, 1.85, 1.2], pop: 2.28 }, say('THOUSANDS OF TONNES', 0, 5.75, 0.33, '#2f7fd0', { hide: 1.83 }), say('AND NO LEGS!', 0, 5.75, 1.91, '#e01b1b')], shake: [2.33] });
}
