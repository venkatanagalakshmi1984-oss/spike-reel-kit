// Roddu meeda pedite fine: a policeman gives a fine paper on the road.
import { Wd, carPic, flat, line, pic, road, rr, say, show, txt } from './park.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tk = pic(400, 520, 1.2, g => { rr(g, 14, 14, 372, 492, 18, '#fff', '#1c1612', 15); txt(g, 'FINE', 200, 100, 110, '#e01b1b', 330); txt(g, '\u20B9', 200, 290, 200, '#1c1612'); line(g, [[70, 430], [330, 430]], '#9aa3ab', 12); });
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9], who: [['pilot', -1.2, 2.8, 'half angry flat PUSH', { z: 1.8 }]], items: [{ o: carPic(2.6, '#2f7fd0', 'sad'), at: [.75, 1.9, .8] }, { o: tk, at: [.45, 3.9, 1.8], pop: 0.42, sway: [.12, 8] }, say('ROAD = FINE', 0, 5.7, 0.67, '#e01b1b')] });
}
