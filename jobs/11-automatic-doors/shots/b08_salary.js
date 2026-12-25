// Jeetam adagadu, nidrapodu: no salary, no sleep: both signs are crossed out.
import { Wd, cir, cross, flat, guard, pic, rr, show, txt } from './doors.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const m = pic(500, 320, 1.7, g => { rr(g, 14, 40, 472, 240, 20, '#8fdc8a', '#1c1612', 16); cir(g, 250, 160, 74, '#dff7da', 12); txt(g, '\u20B9', 250, 166, 110, '#1c1612'); }); const z = pic(500, 500, 1.6, g => { cir(g, 250, 250, 220, '#1d2a55', 18); txt(g, 'Zz', 250, 260, 220, '#ffe14a'); });
  return show(stage, dur, { set: ['flat', '#cfe3ff', '#6d93e0'], cam: [3.2, 9.6, 8.9], items: [{ o: guard(2.1, 'smug'), at: [0, 2.7, .6] }, { o: m, at: [-.95, 4.5, .5], pop: 0.03, sway: [.06, 8] }, { o: cross(1.0), at: [-.35, 4.0, .9], pop: 0.38 }, { o: z, at: [1.0, 4.5, .5], pop: 0.84, sway: [.06, 7] }, { o: cross(1.0), at: [1.5, 4.0, .9], pop: 1.18 }], shake: [0.38, 1.18] });
}
