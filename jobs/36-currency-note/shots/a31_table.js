// Mee table okappudu koteeswarudu: your table was once a millionaire.
import { Wd, crown, homeS, say, show, tablP } from './note.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.3], items: [{ o: tablP(3.2, 'smug'), at: [0, 2.6, .8], hop: [.04, 8] }, { o: crown(1.2), at: [0, 3.68, 1.0], pop: 1.43 }, say('YOUR TABLE...', 0, 5.65, 0.15, '#2f7fd0', { hide: 1.39 }), say('ONCE A MILLIONAIRE!', 0, 5.65, 1.43, '#e01b1b')], shake: [1.48] });
}
