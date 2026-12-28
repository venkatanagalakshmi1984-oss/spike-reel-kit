// Ivaala tiffin enti adi koodaa: what is for breakfast today, that too.
import { HOLD, REACH, Wd, cockS, say, show, tiffP } from './bbox.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cockS(st), cam: [2.9, 9.5, 8.4], who: [['pilot', -.75, 3.0, [[0, 'happy up open REACH'], [1.53, 'shock up - HOLD']], { z: 1.0 }]], items: [{ o: tiffP(1.6), at: [.85, 2.7, 1.2], pop: 0.53 }, say('WHAT\'S FOR BREAKFAST?', 0, 5.65, 0.13, '#2f7fd0', { hide: 1.53 }), say('THAT TOO!', 0, 5.65, 1.59, '#e01b1b')], shake: [1.63] });
}
