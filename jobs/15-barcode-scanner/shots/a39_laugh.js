// Naayanamma navvindi: Grandma bends over laughing.
import { Wd, pic, shop, show, txt } from './barcode.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st, false), cam: [2.9, 9.6, 8.7], who: [['amma', .75, 3.0, 'happy up open BELLY hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.3, bob: .16, f: 12 }], ['tatab', -.95, 3.0, 'dot worried - hips', { z: 1.1 }]], items: [...[[-.2, 4.6], [.5, 5.0], [1.2, 4.6]].map(([x, y], i) => ({ o: pic(300, 200, .62, g => { txt(g, 'HA', 158, 106, 150, '#1c1612'); txt(g, 'HA', 150, 98, 146, '#ffd23c'); }), at: [x, y, 1.4], pop: 0.52 + i * .15, sway: [.15, 9] }))] });
}
