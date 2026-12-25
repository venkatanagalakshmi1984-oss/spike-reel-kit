// Anduke adugunaa mandamaina concrete palaka vestaaru: a very thick slab drops to the bottom of the hole.
import { Wd, burst, ground, pit, say, show, slab } from './park.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(3.3, '#c9b190'); scene.add(p); p.userData.set(3.7); const D = burst(scene, 50, '#c9b190', .11);
  return show(stage, dur, { set: 'none', cam: [3.0, 10, 9], items: [{ o: slab(3.2, 'smug'), at: [0, 8, -.5], mv: [[1.14, 1.60, [0, 1.9, -.5], 'in']] }, say('THICK SLAB', 0, 5.9, 1.85, '#ffd23c')], shake: [[1.60, .12]], f: t => D(t, 1.60, [0, 1.6, 0], 2.6, .8) });
}
