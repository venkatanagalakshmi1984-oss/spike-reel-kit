// Appatlo koodaa janaaniki kaavaalani bhayapadatam saradaa: even then people loved to be scared on purpose.
import { Wd, say, show, sledP, snowS, speedL } from './coaster.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => snowS(st), cam: [2.9, 9.6, 8.4], items: [{ o: speedL(5, 4), at: [.6, 3.4, .3], mv: [[0.00, 3.80, [-1.2, 3.4, .3], 'lin']] }, { o: sledP(2.9, [['tata', 'o'], ['pinni', 'o']]), at: [0, 3.0, .6], jit: .02, bob: [.06, 9] }, say('EVEN THEN...', 0, 5.8, 0.20, '#2f7fd0', { hide: 1.50 }), say('SCARED JUST FOR FUN!', 0, 5.8, 1.58, '#e01b1b')] });
}
