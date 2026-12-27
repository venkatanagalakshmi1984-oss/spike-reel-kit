// Scanner oka velugu ni aa geetala meeda vestundi: the hand scanner shines a red light on the lines.
import { Wd, beam, bigCode, flat, gun, say, show } from './barcode.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = beam([-.32, 3.72], [1.05, 3.1], .28, .75, '#ff3b4a', 1.0); scene.add(b);
  return show(stage, dur, { set: ['flat', '#5b6fa8', '#222b52'], cam: [3.0, 9.8, 8.9], items: [{ o: gun(1.9, 'happy', 1), at: [-1.2, 4.0, .8], rot: -.32 }, { o: bigCode(1.9), at: [1.0, 3.1, .3] }, say('SCANNER', -.7, 5.75, 0.23, '#ffd23c', { hide: 1.33 }), say('LIGHT ON!', 0, 5.75, 1.38, '#e01b1b')], shake: [1.33], f: t => b.userData.k(t > 0.83 ? .42 + .12 * Math.sin(t * 14) : 0) });
}
