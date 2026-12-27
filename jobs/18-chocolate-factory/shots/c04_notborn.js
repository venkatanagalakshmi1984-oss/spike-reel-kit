// Nenu chocolate gaa puttaledu: a baby cot with a chocolate bar gets a big cross.
import { CHOC, Wd, bar, cross, flat, pic, rr, say, show } from './choco.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd9e6', '#ff9dbd'], cam: [3.0, 9.6, 8.8], items: [{ o: bar(1.7, 'sleepy', CHOC, false, false), at: [0, 3.5, .3] }, { o: pic(1000, 520, 3.4, g => { rr(g, 20, 20, 960, 60, 26, '#c98a4a', '#1c1612', 22); rr(g, 20, 400, 960, 60, 26, '#c98a4a', '#1c1612', 22); for (let i = 0; i < 8; i++) rr(g, 60 + i * 120, 70, 40, 340, 10, '#e0b071', '#1c1612', 14); }), at: [0, 2.55, .7] }, { o: cross(2.3), at: [0, 3.3, 1.2], pop: 0.97 }, say('NOT BORN SWEET', 0, 5.6, 1.02, '#e01b1b')], shake: [0.97] });
}
