// Daani peru separator: the white sheet bows with its name.
import { Wd, flat, say, separator, show } from './ev.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e6ffd9', '#58c06a'], cam: [3.1, 9.6, 8.8], items: [{ o: separator(1.6, 3.1, 'happy'), at: [0, 3.0, .5], sway: [.08, 7] }, say('SEPARATOR', 0, 5.6, 0.65, '#1f9d4d')] });
}
