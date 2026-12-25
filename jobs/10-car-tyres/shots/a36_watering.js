// Roju neellu postunnaadu: every morning he waters the tyre; the tyre gives up.
import { M, REACH, THREE, Wd, can, flow, mesh, say, show, tyreGuy, yard } from './tyre.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = flow(scene, 70, '#58b9f5', .06, .3);
  return show(stage, dur, { set: 'yard', cam: [2.8, 9.8, 9], who: [['tata', -1.25, 2.7, 'happy up - REACH']], items: [{ o: can(1.3), at: [-.35, 3.6, 1.6], rot: -.25, sway: [.08, 5] , s: 1 }, { o: tyreGuy(1.9, 'smooth', 'sad'), at: [.75, 1.95, 1] }, { o: mesh(new THREE.SphereGeometry(1, 30, 12), M('#7a4a26', { roughness: 1 })), at: [.75, .4, .9] }, say('DAY 47', .3, 5.2, 0.20, '#ffd23c')], f: (t, { I }) => { I[2].g.scale.set(1.1, .8, .8); I[0].g.scale.set(-1, 1, 1); w(t, 1, [.3, 3.95, 1.6], [.75, 2.7, 1.6], .15, .15, 2); } });
}
