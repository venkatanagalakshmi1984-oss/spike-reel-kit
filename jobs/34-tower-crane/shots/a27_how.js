// Pani aipoyaaka digadam elaa: after the work, how does it come down.
import { Wd, craneG, flat, say, show, siteS } from './crane.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(6, 2.5, 'worry', .55);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.6], who: [['babai', -1.05, 2.8, 'dot worried flat THINK', { z: 1.2 }]], items: [{ o: C, at: [.8, .7, .5] }, say('WORK IS OVER', 0, 5.8, 0.45, '#2f7fd0', { hide: 1.21 }), say('HOW TO GET DOWN?', 0, 5.8, 1.25, '#e01b1b')] });
}
