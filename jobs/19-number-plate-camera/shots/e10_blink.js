// Maavayya reppa veselope: a huge eye begins to blink.
import { Wd, clamp01, eyeB, flat, say, show } from './plate.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const E = eyeB(3.5);
  return show(stage, dur, { set: ['flat', '#f3efe6', '#e0c9a0'], cam: [3.0, 9.6, 8.7], items: [{ o: E, at: [0, 3.4, .4] }, say('BEFORE A BLINK', 0, 5.6, 0.73, '#2f7fd0')], f: t => E.userData.shut(clamp01((t - 0.98) / .7) * .7) });
}
