// Aa rekulu mana ventruka kante sannam: under a lens the hair is far thicker than the foil.
import { Wd, flat, hairLine, say, show, thinLine } from './ev.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff4d6', '#ffc27a'], cam: [3.2, 9.8, 9], items: [{ o: hairLine(3.5), at: [0, 4.2, .3], pop: 0.80 }, say('YOUR HAIR', 0, 5.5, 0.90, '#ffffff'), { o: thinLine(3.5), at: [0, 2.7, .3], pop: 0.05 }, say('FOIL', 0, 2.05, 0.20, '#e07b30', { w: 1.6, hide: 0.70 }), say('THINNER!', 0, 3.3, 1.50, '#1f9d4d', { w: 2.5 })] });
}
