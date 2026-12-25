// Daani lopala errati dravam untundi: the bulb with red liquid wakes up smiling.
import { Wd, bulb3, flat, say, show } from './sprink.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3e3', '#ff9a9a'], cam: [3.2, 9.6, 8.8], items: [{ o: bulb3(1.5, '#e01b1b', 'happy'), at: [0, 3.1, .3], sway: [.08, 6], pop: 0.03 }, say('RED LIQUID', 0, 5.8, 0.81, '#e01b1b')] });
}
