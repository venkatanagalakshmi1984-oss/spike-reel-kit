// Peru green, kaani rangu nalupe: a green paint bucket is crossed out; the tyre is still black.
import { Wd, bucket, cross, flat, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e6ffd9', '#58c06a'], cam: [3.1, 9.8, 9], items: [{ o: bucket('#3ddc84', 1.7), at: [-1.05, 3.0, .6], sway: [.06, 8] }, { o: cross(1.9), at: [-1.05, 2.9, 1], pop: 0.83 }, { o: tyreGuy(2.1, 'smooth', 'smug'), at: [1.0, 2.9, .6], hop: [.1, 9] }, say('NAME: GREEN', 0, 5.7, 0.08, '#1f9d4d', { w: 3 }), say('COLOUR: BLACK', 0, 4.75, 1.33, '#1c1612', { w: 3 })] });
}
