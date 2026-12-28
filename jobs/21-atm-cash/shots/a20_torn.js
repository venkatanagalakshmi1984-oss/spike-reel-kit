// Alaanti notlu chirigina notlu vere dabbaaloki veltaayi: such notes and torn notes go to another box.
import { Wd, flat, noteP, pic, poly, rr, say, show, txt } from './cash.js';
export async function build({ dur = 4.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.8, 8.7], items: [{ o: noteP(1.6, '500', 'worry'), at: [-.9, 4.35, .6], pop: 0.20, mv: [[2.70, 3.30, [.2, 2.9, .3], 'in']], hide: 3.32 }, { o: noteP(1.6, '500', 'sad', { torn: 1 }), at: [.9, 4.1, .6], pop: 1.50, mv: [[3.00, 3.65, [.3, 2.9, .3], 'in']], hide: 3.67 }, { o: pic(900, 700, 2.3, g => { poly(g, [[60, 90], [840, 90], [760, 660], [140, 660]], '#8a6a44', 28); rr(g, 170, 260, 560, 190, 20, '#fff', '#1c1612', 16); txt(g, 'REJECT', 450, 360, 140, '#e01b1b', 480); }), at: [0, 2.45, .8], pop: 2.30 }, say('TORN NOTE', 0, 5.75, 1.50, '#1c1612', { hide: 2.65 }), say('OTHER BOX', 0, 5.75, 2.70, '#e01b1b')] });
}
