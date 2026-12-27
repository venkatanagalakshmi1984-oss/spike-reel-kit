// Inko rakam thermal camera: a new camera arrives with sunny colours.
import { Wd, camSide, flat, say, show } from './cctv.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ff9d3c', '#8a1a6a'], cam: [3.1, 9.8, 8.9], items: [{ o: camSide(3.2, 'smug', false), at: [4.4, 3.3, .4], mv: [[0.20, 0.80, [0, 3.3, .4], 'out']], hop: [.08, 8] }, say('THERMAL CAMERA', 0, 5.75, 0.90, '#e01b1b')], shake: [0.80] });
}
