// Pencil meeda H B ave: that is H and B on a pencil.
import { Wd, flat, pencil, say, show } from './pencil.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.5], items: [{ o: pencil(1.0, 3.6, '#58b9f5', 'calm', { s: 'H' }), at: [-.8, 3.05, .5] }, { o: pencil(1.0, 3.6, '#ffc21a', 'happy', { s: 'B' }), at: [.8, 3.05, .5] }, say('H AND B!', 0, 5.8, 0.45, '#e01b1b')], shake: [0.50] });
}
