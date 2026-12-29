// Okko mukka rendu moodu tannulu: each piece is two or three tonnes.
import { Wd, say, segP, show, tubeS } from './metro.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.6, 8.4], items: [{ o: segP(3.1), at: [0, 6.5, .5], mv: [[0.10, 0.90, [0, 3.0, .5], 'in']] }, say('EACH PIECE...', 0, 5.7, 0.15, '#2f7fd0', { hide: 1.25 }), say('2 TO 3 TONNES!', 0, 5.7, 1.30, '#e01b1b')], shake: [0.92] });
}
