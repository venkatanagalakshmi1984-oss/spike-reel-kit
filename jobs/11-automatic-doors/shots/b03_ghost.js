// Taatayya bhayapaddaadu, Dayyam Dayyam: he screams at the open door; a tiny ghost idea pops up.
import { HOLD, Wd, faced, mall, pic, poly, say, show } from './doors.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage); d.userData.open(1); const gh = faced(pic(500, 600, 1.7, g => { poly(g, [[60, 560], [40, 60, 250, 40], [460, 60, 440, 560], [390, 500, 345, 560], [300, 500, 250, 560], [205, 500, 155, 560], [110, 500, 60, 560]], '#ffffff', 17); }), 'shout', .95, 0, .2);
  return show(stage, dur, { set: 'none', cam: [3.1, 9.2, 8.6], who: [['tata', -.75, 3.0, [[0, 'wide worried - HOLD'], [1.30, 'shock worried - UP +sweat']], { z: 1.6, bob: .16, f: 18, mv: [[1.30, dur, -1.0]] }]], items: [{ o: gh, at: [.95, 3.6, 1], pop: 1.32, bob: [.2, 7], sway: [.12, 9] }, say('GHOST!', 0, 5.7, 1.35, '#e01b1b')], shake: [[1.32, .07], [1.90, .06]] });
}
