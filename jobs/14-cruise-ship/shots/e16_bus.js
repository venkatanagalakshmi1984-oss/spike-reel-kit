// Bus lo kaallu vedalpugaa petti nilabadite padipomu kadaa: a man stands with wide legs in a shaking bus.
import { Wd, bus, flat, line, pic, say, show } from './cruise.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const legs = pic(600, 400, 1.75, g => { line(g, [[270, 10], [60, 380], [10, 380]], '#1c1612', 20); line(g, [[330, 10], [540, 380], [590, 380]], '#1c1612', 20); });
  return show(stage, dur, { set: ['flat', '#cdeeff', '#8fd0a0', false], cam: [3.0, 9.8, 9], who: [['guy', 0, 2.7, [[0, 'dot worried flat UP +seated'], [1.57, 'happy up grin UP +seated']], { z: 1.2, y: .55, bob: .04, f: 14 }]], items: [{ o: bus(4.6), at: [0, 3.0, 0], jit: .02, sway: [.03, 9] }, { o: legs, at: [0, 1.08, 1.25] }, say('LEGS WIDE!', 0, 6.0, 0.87, '#ffd23c')], shake: .02 });
}
