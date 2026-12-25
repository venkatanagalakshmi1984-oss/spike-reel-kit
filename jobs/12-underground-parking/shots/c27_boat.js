// Padavani tosinattu, Le Le Telipo: the building floats like a boat; the water shouts Get up.
import { Wd, house2, line, pic, poly, say, sea, show } from './park.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const bt = pic(1000, 420, 3.2, g => { poly(g, [[40, 80], [960, 80], [860, 340, 700, 390], [300, 390], [140, 340, 40, 80]], '#b9762f', 20); line(g, [[90, 170], [910, 170]], '#fff', 22); });
  return show(stage, dur, { set: 'sea', cam: [3.2, 10, 9], items: [{ o: house2(1.6, 'shout'), at: [0, 3.6, .8], bob: [.2, 5], sway: [.12, 4] }, { o: bt, at: [0, 2.0, 1.0], bob: [.2, 5], sway: [.12, 4] }, say('GET UP! FLOAT!', 0, 5.9, 1.27, '#2f7fd0')] });
}
