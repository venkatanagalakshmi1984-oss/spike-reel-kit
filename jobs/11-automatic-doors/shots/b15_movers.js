// Kaani radar ki kadilevaalle baagaa kanipistaaru: radar sees the dancing people brightly.
import { Wd, guard, inside, radio, say, show } from './doors.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = radio(scene, 5); inside(stage);
  return show(stage, dur, { set: 'none', cam: [3.2, 9.8, 9], who: [['guy', -1.0, 2.8, [[0, 'happy up grin wave'], [0.97, 'happy up open UP']], { bob: .25, f: 14 }], ['lady', 1.0, 2.7, [[0, 'happy up grin wave'], [0.97, 'happy up open UP']], { bob: .25, f: 15 }]], items: [{ o: guard(1.6, 'happy'), at: [0, 5.2, .6] }, say('MOVING = I SEE YOU', 0, 6.4, 1.02, '#1f9d4d')], f: t => w(t, .9, [0, 4.6, 1], [0, 2.4, 1.2], .6, 3, .8) });
}
