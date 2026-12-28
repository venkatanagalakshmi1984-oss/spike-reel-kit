// Chinna randhram nunchi nokkite sannani kaddeelu vastaayi: pressed through a small hole, thin rods come out.
import { Wd, flat, pressP, rodP, say, show } from './pencil.js';
export async function build({ dur = 4.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.8, 8.7], items: [{ o: pressP(2.4), at: [0, 4.1, .6] }, { o: rodP(.26, 2.0, 'none'), at: [0, 3.6, .4], mv: [[1.93, 3.83, [0, 1.9, .4], 'lin']] }, say('SMALL HOLE', 0, 5.98, 1.02, '#2f7fd0', { hide: 2.78, z: 1.6 }), say('THIN RODS!', 0, 5.98, 2.83, '#e01b1b', { z: 1.6 })], f: (t, { I }) => { I[0].g.position.y = 4.1 + .04 * Math.sin(t * 22); } });
}
