// Lopali nallani kaddini andaroo lead antaaru: everyone calls the black rod lead.
import { Wd, board3, flat, rodP, say, show } from './pencil.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.8, 8.7], items: [{ o: rodP(.85, 3.7, 'smug'), at: [-.7, 3.1, .5] }, { o: board3(1.7, 'LEAD'), at: [.85, 2.9, .8], pop: 2.50 }, say('THE BLACK ROD', 0, 5.75, 0.67, '#1c1612', { hide: 2.37 }), say('CALLED "LEAD"', 0, 5.75, 2.50, '#2f7fd0')] });
}
