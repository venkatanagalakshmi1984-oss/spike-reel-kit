// Vivarinchindi Italy scientist Venturi: explained by the Italian scientist Venturi.
import { Wd, homeS, itFlag, say, show } from './pump.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#e9dcc0'), cam: [2.9, 9.5, 8.4], who: [['boss', -.6, 3.1, [[0, 'happy up smile ONE shirt:#6b4a2e'], [1.73, 'happy up grin OPEN shirt:#6b4a2e']], { z: 1.1 }]], items: [{ o: itFlag(1.2), at: [1.15, 2.9, .8], pop: 0.80, sway: [.05, 5] }, say('ITALY', 0, 5.65, 0.83, '#1f9d4d', { hide: 1.68 }), say('MR. VENTURI', 0, 5.65, 1.74, '#1c1612')] });
}
