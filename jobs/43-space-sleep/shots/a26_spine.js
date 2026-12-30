// Vennemuka saagutundi, rendu angulaala varaku: the spine stretches, up to two inches.
import { Wd, clamp01, flat, growP, say, show, spinP } from './spc.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = spinP(1.65), H = growP(2.6);
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.6, 8.3], items: [{ o: P, at: [-1.05, 3.45, .5] }, { o: H, at: [.75, 3.4, .5] }, say('THE SPINE STRETCHES', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.50 }), say('UP TO 2 INCHES', 0, 5.75, 1.56, '#e01b1b')], f: t => { P.userData.set(clamp01((t - 0.60) / .9)); H.userData.set(clamp01((t - 0.70) / .9)); } });
}
