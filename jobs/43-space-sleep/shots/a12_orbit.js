// Endukante space station gantannaraki okasaari bhoomini chuttestundi: because the station goes round the earth once in an hour and a half.
import { Wd, orbP, say, show, spaceS } from './spc.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const O = orbP(3.5);
  return show(stage, dur, { set: st => spaceS(st, false), cam: [3.0, 9.6, 8.3], items: [{ o: O, at: [0, 3.45, .5] }, say('THE SPACE STATION', 0, 5.8, 0.30, '#2f7fd0', { hide: 2.00 }), say('ONE ROUND: 1.5 HOURS', 0, 5.8, 2.04, '#e01b1b')], f: t => O.userData.set((t - 0.10) * .3) });
}
