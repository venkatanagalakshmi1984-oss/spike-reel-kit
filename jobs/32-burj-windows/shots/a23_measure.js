// Mundu oka chinna parikaramto gaali vegam choostaaru: first they check the wind speed with a small device.
import { REACH, Wd, anemP, say, show, skyS } from './burjw.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = anemP(2.0);
  return show(stage, dur, { set: st => skyS(st), cam: [2.9, 9.7, 8.5], who: [['engineer', -1.05, 2.9, 'dot up smile REACH', { z: 1.1 }]], items: [{ o: D, at: [.75, 2.7, .7] }, say('FIRST, CHECK THE WIND', 0, 5.7, 0.83, '#2f7fd0')], f: t => D.userData.turn(t * 9) });
}
