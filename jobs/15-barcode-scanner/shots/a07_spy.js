// Rahasya bhaasha: the barcode is a spy with a hat and dark glasses.
import { Wd, bigCode, flat, say, shades, show, spyHat } from './barcode.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.4, 8.5], items: [{ o: bigCode(2.9), at: [0, 2.9, .4], sway: [.04, 6] }, { o: shades(1.7), at: [0, 3.25, 1.0], sway: [.04, 6] }, { o: spyHat(2.3), at: [0, 4.35, .9], mv: [], pop: 0.07 }, say('SECRET CODE', 0, 5.7, 0.17, '#8338ec')] });
}
