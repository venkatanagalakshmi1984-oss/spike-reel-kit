// Maa maavayya car tyre puncture ayindi: Maavayya's red car drives in and the tyre bursts.
import { Wd, boom, carPic, road, show, steam } from './tyre.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const c = carPic(3.7, '#e63946', 'happy'), c2 = carPic(3.7, '#e63946', 'shout', true); const p = steam(scene, 24, '#ffffff', .5);
  return show(stage, dur, { set: 'road', cam: [2.9, 10, 9.2], who: [['mama', -1.35, 2.5, [[0, 'happy up grin wave'], [1.60, 'shock up open shrug +sweat']], { z: 1.9 }]], items: [{ o: c, at: [-3.5, 1.95, .8], mv: [[0, 1.40, [.3, 1.95, .8], 'out']], hop: [.06, 20], hide: 1.60 }, { o: c2, at: [.3, 1.85, .8], pop: 1.60, sway: [.02, 20] }, { o: boom('PHUT!', 1.9), at: [.9, 3.6, 1.6], pop: 1.62 }], shake: [[1.60, .08]], f: t => p(t, t > 1.70 ? .9 : 0, 1.3, 1.2, 1.5, 1.6, .5) });
}
