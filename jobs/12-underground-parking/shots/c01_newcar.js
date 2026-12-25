// Maa baabai kotta car konnaadu: Baabai hugs his shiny new blue car.
import { Wd, burst, carPic, road, say, show } from './park.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 60, '#ffe14a', .08);
  return show(stage, dur, { set: 'road', cam: [2.9, 10, 9], who: [['babai', -1.3, 2.6, [[0, 'happy up grin wave'], [1.20, 'happy up grin UP']], { z: 1.8, bob: .12, f: 11 }]], items: [{ o: carPic(3.5, '#2f7fd0', 'happy'), at: [.35, 1.95, .8], hop: [.08, 10] }, say('NEW CAR!', 0, 5.6, 0.75, '#ffd23c')], f: t => b(t, 1.20, [.4, 3.2, 1.4], 2.6) });
}
