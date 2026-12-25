// Lekapote car skating chestundi: without lines the car spins round on the wet road like a skater.
import { Wd, carPic, drops, road, say, show, steam } from './tyre.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = drops(scene, 130); const s = steam(scene, 24, '#cfeaff', .5);
  return show(stage, dur, { set: ['road', false], cam: [2.8, 10, 9.4], who: [['mama', -1.5, 2.1, 'shock worried shout UP', { z: 2.2 }]], items: [{ o: carPic(2.9, '#e63946', 'shout'), at: [-.7, 1.9, .6], mv: [[0, dur, [.7, 1.9, .6], 'lin']], sway: [.35, 9] }, say('SKATING!', 0, 5.4, 1.02, '#ffd23c')], f: t => { r(t); s(t, .8, -.2 + t, 1.1, 1.4, .8, 1); } });
}
