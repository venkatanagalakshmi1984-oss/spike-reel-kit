// Scanner mundu nilabaddaadu: he stands in front of the scanner in the shop.
import { Wd, beam, gun, say, shop, show } from './barcode.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = beam([.5, 3.88], [-.7, 2.95], .26, .5, '#ff3b4a', 1.5); scene.add(b);
  return show(stage, dur, { set: st => shop(st, false), cam: [2.9, 9.8, 8.8], who: [['tatab', -.7, 3.2, 'happy smug - hips', { z: 1.2 }]], items: [{ o: gun(1.4, 'worry', -1), at: [1.15, 4.1, .9], rot: .3 }, say('SCAN ME!', 0, 5.75, 0.30, '#ffd23c')], f: t => b.userData.k(t > 0.50 ? .4 + .1 * Math.sin(t * 14) : 0) });
}
