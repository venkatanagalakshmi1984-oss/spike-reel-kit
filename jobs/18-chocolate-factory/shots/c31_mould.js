// Chivariki achullo posi: liquid chocolate fills the blue mould.
import { Wd, clamp01, factory, ladle, mould, say, show } from './choco.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const U = mould(3.4);
  return show(stage, dur, { set: 'factory', cam: [3.0, 9.8, 8.9], items: [{ o: U, at: [0, 2.7, .4] }, { o: ladle(1.9), at: [-.6, 4.5, 1], mv: [[0.77, 1.77, [.9, 4.5, 1], 'lin']], sway: [.08, 9] }, say('INTO THE MOULD', 0, 5.95, 0.87, '#2f7fd0')], f: t => U.userData.fill(clamp01((t - 0.77) / 1.0)) });
}
