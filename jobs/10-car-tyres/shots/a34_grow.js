// Taatayya maatram, green tyre ante: Taatayya plants a tyre in the garden.
import { M, REACH, THREE, Wd, mesh, say, show, tyreGuy, yard } from './tyre.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.8, 10, 9.2], who: [['tata', -1.2, 2.7, [[0, 'dot smug - hips'], [1.33, 'happy up - REACH']]]], items: [{ o: tyreGuy(1.9, 'smooth', 'worry'), at: [.75, 1.95, 1], sway: [.05, 7] }, { o: mesh(new THREE.SphereGeometry(1, 30, 12), M('#7a4a26', { roughness: 1 })), at: [.75, .4, .9], s: 1 }, say('GREEN TYRE?', .2, 5.2, 1.33, '#1f9d4d')], f: (t, { I }) => I[1].g.scale.set(1.1, .8, .8) });
}
