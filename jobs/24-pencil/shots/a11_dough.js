// Pindi laagaa chestaaru: it is made into a dough.
import { Wd, dough, flat, say, show } from './pencil.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#f0a04a'], cam: [3.0, 9.4, 8.4], items: [{ o: dough(2.8, 'happy'), at: [0, 3.0, .5], pulse: [.05, 11] }, say('BLACK DOUGH', 0, 5.6, 0.12, '#1c1612')] });
}
