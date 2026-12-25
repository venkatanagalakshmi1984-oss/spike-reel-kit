// Okko rangu okko vediki pagulutundi: each colour has its own temperature.
import { Wd, bulb3, flat, say, show } from './sprink.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3c4', '#ff9a5c'], cam: [3.1, 9.6, 8.9], items: [...[['#e01b1b', -1.15, '68\u00B0'], ['#ffd23c', 0, '79\u00B0'], ['#1f9d4d', 1.15, '93\u00B0']].flatMap(([c, x, s], i) => [{ o: bulb3(.95, c, 'worry'), at: [x, 2.95, .3], jit: .015 * (3 - i) }, say(s, x, 5.0, 0.63 + i * .3, '#ffffff', { w: 1.15 })])] });
}
