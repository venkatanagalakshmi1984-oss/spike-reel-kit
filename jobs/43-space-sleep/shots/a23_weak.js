// Lekapote emukalu kandaraalu balam taggipotaayi: otherwise bones and muscles lose strength.
import { Wd, armW, boneP, flat, say, show } from './spc.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.4, 8.2], items: [{ o: boneP(2.4, 'sad'), at: [0, 4.3, .5], pop: 0.60, jit: .012 }, { o: armW(1.7), at: [0, 2.95, .6], pop: 1.16 }, say('IF NOT...', 0, 5.65, 0.10, '#2f7fd0', { hide: 0.66 }), say('WEAK BONES, MUSCLES', 0, 5.65, 0.70, '#e01b1b')] });
}
