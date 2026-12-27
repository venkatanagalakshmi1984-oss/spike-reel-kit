// Nela kinda parupu laagaa padukuni untundi: the battery sleeps like a mattress under the car floor.
import { Wd, carPic, flat, pack, pillow, say, show, zzz } from './ev.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd9ff', '#6d7fd0', false], cam: [3.0, 9.8, 8.8], items: [{ o: carPic(3.9, '#33b887', 'calm'), at: [0, 3.9, .1], bob: [.04, 4] }, { o: pack(3.4, 'sleepy'), at: [0, 2.72, .5], pop: 0.05, pulse: [.02, 5] }, { o: pillow(.95), at: [-1.45, 2.95, .4], pop: 0.90 }, { o: zzz(1.0), at: [1.45, 4.95, 1], pop: 1.45, bob: [.12, 5] }, say('UNDER THE FLOOR', -.2, 6.05, 0.60, '#ffd23c', { w: 3.3 })] });
}
