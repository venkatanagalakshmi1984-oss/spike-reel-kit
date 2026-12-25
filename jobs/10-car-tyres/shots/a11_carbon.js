// Aa nallati podi peru carbon black: the black powder sack takes a bow with its name.
import { Wd, faced, flat, sackPic, say, show, steam } from './tyre.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = steam(scene, 24, '#4a4f57', .5);
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#7fb2e6'], cam: [3.1, 9.8, 8.8], items: [{ o: faced(sackPic('', 2.9, '#4a4f57'), 'happy', 1.6, 0, 0), at: [0, 2.7, .5], sway: [.06, 7] }, say('CARBON BLACK', 0, 5.4, 1.48, '#1c1612')], f: t => D(t, .7, 0, 4.0, 0, 1.6, 1.2) });
}
