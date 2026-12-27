// Konni geetalu sannam konni laavu: a thin bar and a fat bar stand together.
import { Wd, barGuy, flat, say, show } from './barcode.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.9], items: [{ o: barGuy(true, .85, 3.6, 'worry'), at: [-1.15, 2.95, .5], pop: 0.37, sway: [.05, 7] }, { o: barGuy(true, 2.1, 3.6, 'happy'), at: [.75, 2.95, .5], pop: 1.42, hop: [.06, 8] }, say('THIN', -1.1, 5.6, 0.87, '#2f7fd0', { w: 1.5 }), say('FAT', .8, 5.6, 1.57, '#e01b1b', { w: 1.5 })], shake: [1.47] });
}
