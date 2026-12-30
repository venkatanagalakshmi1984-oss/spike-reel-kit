// Maa baabai railu engine lopala choosi shock: Baabai looks inside a train engine and is shocked.
import { REACH, Wd, cabS, say, show } from './trn.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cabS(st), cam: [2.9, 9.7, 8.4], who: [['babai', 0, 2.9, [[0, 'dot up smile REACH'], [2.00, 'shock up open UP']], { z: 1.1 }]], items: [say('INSIDE A TRAIN ENGINE', 0, 5.75, 0.30, '#2f7fd0', { hide: 2.10 }), say('SHOCK!', 0, 5.75, 2.16, '#e01b1b')], shake: [2.20] });
}
