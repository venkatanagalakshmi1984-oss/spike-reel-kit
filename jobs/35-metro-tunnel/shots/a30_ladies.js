// Inko saradaa, chaalaa chotla ee machinelaki aadavaalla perlu pedataaru: in many places these machines get women's names.
import { Wd, bowP, flat, say, show, tbmF } from './metro.js';
export async function build({ dur = 4.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmF(3.0, 'happy');
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.7, 8.5], items: [{ o: M, at: [0, 3.2, .5] }, { o: bowP(1.3), at: [0, 4.75, .9], pop: 3.30, sway: [.08, 6] }, say('ONE MORE FUN THING', 0, 5.8, 0.10, '#2f7fd0', { hide: 1.30 }), say('THESE MACHINES GET...', 0, 5.8, 1.40, '#8338ec', { hide: 3.25 }), say('WOMEN\'S NAMES!', 0, 5.8, 3.30, '#e01b1b')], f: t => { M.userData.turn(-t); if (t > 3.30) M.userData.mood('smug'); }, shake: [3.35] });
}
