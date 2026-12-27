// Okaroju car aagipoyindi: one day the car stops with a cough.
import { HOLD, Wd, carPic, road, say, show, steam } from './ev.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 24, '#cfd6dc', .5);
  return show(stage, dur, { set: 'road', cam: [2.8, 10, 9.2], who: [['mama', -1.25, 2.95, [[0, 'happy up grin wave'], [2.00, 'shock worried wavy HOLD +sweat']], { z: 1.9 }]], items: [{ o: carPic(3.3, '#33b887', 'happy'), at: [-1.2, 1.95, .7], mv: [[0, 2.00, [.45, 1.95, .7], 'out']], hop: [.05, 14], mood: [[1.95, 'sleepy']] }, say('STOPPED!', 0, 5.3, 2.05, '#e01b1b')], shake: [2.00], f: t => s(t, t > 2.00 ? .8 : 0, 1.7, 2.3, 1.3, 1.3, .3) });
}
