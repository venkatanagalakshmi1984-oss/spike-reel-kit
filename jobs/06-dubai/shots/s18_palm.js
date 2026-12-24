// Taati chettu aakaaramlo island kattesaaru: from above, the trunk, the leaves and the ring draw a giant palm tree in the sea.
import { Wd, clamp01, dots, palmIsle, run, sea } from './dubai.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const p = palmIsle(); p.position.set(0, .1, -.4); p.scale.setScalar(.84); scene.add(p); const B = dots(scene, 40, { r: .05, color: '#ffffff', glow: .4 }); 
  return run(stage, dur, [{ t: 0, pos: [0, 11.6, 3.2], look: [0, 0, .5], fov: 46 }, { t: dur, pos: [0, 10.9, 4.4], look: [0, 0, .75], fov: 46 }], t => { wv(t * .4); p.userData.grow(clamp01((t - 0.02) / .3) * 1.01, clamp01((t - 0.29) / .5) * 1.01, clamp01((t - 0.77) / .4) * 1.01); for (let i = 0; i < 40; i++) B.put(i, 0, -5, 0, .0001); });
}
