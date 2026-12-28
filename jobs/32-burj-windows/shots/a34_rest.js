// Migataavi moodu nelallo chestaa: I will do the rest in three months.
import { Wd, flat, homeS, say, show } from './burjw.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['tata', -.75, 3.1, 'happy smug - hips', { z: 1.1 }], ['amma', 1.05, 2.9, [[0, 'dot up flat hips hairc:#c9ccd1 shirt:#8f5bd6'], [0.93, 'wide angry shout UP hairc:#c9ccd1 shirt:#8f5bd6']], { z: 1.0 }]], items: [say('THE REST...', 0, 5.65, 0.11, '#2f7fd0', { hide: 0.88 }), say('IN 3 MONTHS!', 0, 5.65, 0.93, '#e01b1b')], shake: [0.98] });
}
