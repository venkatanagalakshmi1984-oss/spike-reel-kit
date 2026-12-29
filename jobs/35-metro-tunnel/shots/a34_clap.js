// Dhadel, andaroo chappatlu: crash, everyone claps.
import { Wd, clapH, flat, say, show, tbmF } from './metro.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.6, 8.4], who: [['engineer', -1.25, 2.4, 'happy up grin UP', { z: 1.1, bob: .14 }], ['worker', 1.25, 2.4, 'happy up grin UP', { z: 1.1, bob: .16 }]], items: [{ o: tbmF(2.4, 'happy'), at: [0, 3.6, .4], hop: [.06, 8] }, ...[[-1.4, 4.4], [1.4, 4.4], [0, 1.95]].map(([x, y], i) => ({ o: clapH(.8), at: [x, y, 1.3], pop: 1.00 + i * .12, hop: [.12, 11] })), say('DHADEL!', 0, 5.75, 0.07, '#e01b1b', { hide: 0.90 }), say('EVERYONE CLAPS!', 0, 5.75, 0.95, '#1f9d4d')], shake: [0.10] });
}
