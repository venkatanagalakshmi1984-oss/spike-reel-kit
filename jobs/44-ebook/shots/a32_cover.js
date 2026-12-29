// Aido adugu, cover: step five, the cover.
import { Wd, brushP, flat, say, show, stepP } from './ebook.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.3, 8.1], items: [{ o: stepP(5, 2.3, '#ff7a1a'), at: [0, 3.2, .5], pop: 0.22 }, { o: brushP(1.0), at: [1.35, 3.8, .8], pop: 1.00, sway: [.2, 9] }, say('THE COVER!', 0, 5.6, 1.10, '#e01b1b')], shake: [1.15] });
}
