// Bangaaram kaadu: not gold.
import { Wd, cross, flat, gold, say, show } from './barcode.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff6c9', '#e0a63a'], cam: [3.0, 9.4, 8.6], items: [{ o: gold(2.8, 'smug'), at: [0, 3.2, .4], hop: [.06, 9], mood: [[0, 'smug'], [0.62, 'sad']] }, { o: cross(2.3), at: [0, 3.25, 1], pop: 0.62 }, say('GOLD? NO!', 0, 5.6, 0.17, '#e01b1b')], shake: [0.67] });
}
