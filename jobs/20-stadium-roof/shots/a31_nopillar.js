// Baabai kotta stadium ki velladu stambham ledu: Baabai in the new stadium, no pillar.
import { Wd, say, show, stadS, starP } from './stadium.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stadS(st, true), cam: [2.9, 9.8, 8.8], who: [['babai', 0, 3.2, [[0, 'happy up smile wave'], [2.42, 'happy up grin UP']], { z: 1.2, bob: .1 }]], items: [say('NEW STADIUM', 0, 5.75, 0.97, '#2f7fd0', { hide: 2.42 }), say('NO PILLAR!', 0, 5.75, 2.45, '#1f9d4d'), ...[[-1.4, 4.3], [1.4, 4.4]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .9], pop: 2.57 + i * .1, spin: 2 }))], shake: [2.47] });
}
