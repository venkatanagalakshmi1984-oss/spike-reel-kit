// Kaani parking ledu: every place is full; a NO PARKING board drops.
import { HOLD, Wd, carPic, cir, line, pic, road, show, txt } from './park.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const np = pic(500, 500, 1.9, g => { cir(g, 250, 250, 225, '#fff', 18); cir(g, 250, 250, 190, null, 44, '#e01b1b'); txt(g, 'P', 250, 262, 250, '#1c1612'); line(g, [[116, 116], [384, 384]], '#e01b1b', 44); });
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9.2], who: [['babai', -1.3, 2.5, 'shock worried shout HOLD +sweat', { z: 1.9 }]], items: [{ o: carPic(2.4, '#2f7fd0', 'worry'), at: [.75, 1.8, 1] }, { o: np, at: [.3, 8, .6], mv: [[0.55, 0.80, [.3, 4.6, .6], 'in']] }], shake: [[0.80, .07]] });
}
