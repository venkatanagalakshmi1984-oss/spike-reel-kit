// Anduke raatri camera lo andaroo paata cinema natule: everybody poses like old film heroes.
import { Wd, film, flat, nv, say, show } from './cctv.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => nv(st), cam: [3.0, 9.3, 9.1], who: [['lady', -.9, 2.7, 'happy up open wave shirt:#7b827f', { z: 1.0, bob: .14, f: 9 }], ['guy', .3, 2.9, 'happy smug smirk hips shirt:#a7aeab hat:flat:#2a2f2d', { z: 1.2, bob: .1, f: 9 }], ['pinni', 1.2, 2.4, 'happy up grin UP shirt:#5b6361', { z: .8, bob: .14, f: 10 }]], items: [{ o: film(3.6), at: [0, 3.2, 1.9], jit: .015 }, say('OLD MOVIE!', 0, 5.75, 2.05, '#1c1612', { z: 2.1, w: 2.7 })] });
}
