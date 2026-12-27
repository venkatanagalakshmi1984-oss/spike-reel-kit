// Adi vedini choostundi: people glow yellow and red in a cold blue room.
import { Wd, heat, hot, hud, say, show } from './cctv.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => heat(st), cam: [2.9, 9.8, 9], items: [{ o: hot(1.35), at: [-.7, 2.6, .6], sway: [.04, 6] }, { o: hot(1.05), at: [.75, 2.35, .6], sway: [.05, 7] }, { o: hud('HEAT', 3.05), at: [0, 3.45, 2] }, say('SEES HEAT', 0, 4.55, 0.80, '#e01b1b', { z: 2.1, w: 2.1 })] });
}
