// Pedda rollerlu vachi gattigaa nokkutaayi: two giant rollers press it hard.
import { Wd, factory, pic, roll, rr, say, show } from './ev.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = pic(1000, 160, 4.4, g => { rr(g, 0, 20, 1000, 120, 10, '#23262c', '#1c1612', 16); });
  return show(stage, dur, { set: 'factory', cam: [3.1, 9.8, 8.8], items: [{ o: F, at: [0, 3.2, .2] }, { o: roll(2.4), at: [0, 7.4, .6], spin: -4, mv: [[0.20, 0.65, [0, 4.55, .6], 'in']] }, { o: roll(2.4), at: [0, -1.2, .6], spin: 4, mv: [[0.20, 0.65, [0, 1.85, .6], 'in']] }, say('PRESS!', 0, 6.25, 1.20, '#ffd23c')], shake: [[0.70, .1]] });
}
