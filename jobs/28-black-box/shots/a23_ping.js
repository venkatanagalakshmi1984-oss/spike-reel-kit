// Oka chinna parikaram sabdam pamputoo pilustundi: a small device calls by sending sound.
import { Wd, arcsP, pingP, say, seaS, show } from './bbox.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaS(st), cam: [3.0, 9.6, 8.5], items: [{ o: arcsP(3.6), at: [0, 3.0, .4], pop: 1.43, pulse: [.09, 12] }, { o: pingP(1.7), at: [0, 3.0, .7], hop: [.06, 9] }, say('A SMALL DEVICE', 0, 5.75, 0.37, '#ffd23c', { hide: 1.37 }), say('PING! PING! PING!', 0, 5.75, 1.43, '#e01b1b')] });
}
