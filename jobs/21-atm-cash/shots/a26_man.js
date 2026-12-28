// Alaa anukunna Shepherd Barron puttindi mana Shillong lo: Mr Shepherd-Barron was born in Shillong.
import { Wd, hillsS, say, show } from './cash.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => hillsS(st), cam: [2.9, 9.8, 8.8], who: [['boss', 0, 3.2, [[0, 'happy up smile hips'], [1.90, 'happy up grin wave']], { z: 1.2 }]], items: [say('MR SHEPHERD-BARRON', 0, 5.75, 0.96, '#1c1612', { hide: 1.85 }), say('BORN IN SHILLONG!', 0, 5.75, 2.36, '#1f9d4d')] });
}
