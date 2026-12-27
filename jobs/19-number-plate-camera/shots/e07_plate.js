// Daaniki kaavaalsindi number plate: the camera falls in love with the number plate.
import { Wd, camP, flat, heart, plateP, say, show } from './plate.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd9e6', '#ff9dbd'], cam: [3.0, 9.8, 8.9], items: [{ o: camP(1.9, 'happy'), at: [0, 4.55, .4] }, { o: plateP(3.1, 'smug'), at: [0, 2.35, .8], pop: 1.21, sway: [.05, 7] }, ...[-1.4, 1.45].map((x, i) => ({ o: heart(.6), at: [x, 4.3, 1], pop: 1.37 + i * .12, hop: [.12, 8] })), say('NUMBER PLATE', 0, 5.95, 1.27, '#1f9d4d')], shake: [1.23] });
}
