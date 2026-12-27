// Maavayya style to daaniki pani ledu: he poses in sunglasses; the camera is bored.
import { Wd, camP, flat, say, show } from './plate.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd98a', '#ff9d5c'], cam: [2.9, 9.6, 8.8], who: [['mama', -.9, 3.0, 'shades up smirk hips', { z: 1.4, bob: .1, f: 8 }]], items: [{ o: camP(1.8, 'calm'), at: [1.0, 3.9, .6] }, say('STYLE? NO USE', 0, 5.6, 0.93, '#4a4f57')], shake: [1.55] });
}
