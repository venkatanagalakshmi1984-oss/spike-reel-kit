// Jantikalu chuttinattu: grandmother-style murukku spirals curl up one by one.
import { Wd, box, face, murukku, popIn, run, yard } from './ninety.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); scene.add(box(5, .2, 2.2, '#8a4a22', 0, 1.6, .6)); const A = [[-1.0, 2.75], [1.0, 2.75], [0, 4.4]].map(([x, y], i) => { const m = murukku(.85, 3.4); m.position.set(x, y, .8); scene.add(m); const fa = face(i === 1 ? 'relief' : 'happy', 1.0); fa.position.set(x, y, 1.0); scene.add(fa); return [m, fa]; });
  return run(stage, dur, [{ t: 0, pos: [0, 3.0, 10.2], look: [0, 3.0, 0], fov: 46 }, { t: dur, pos: [0, 3.0, 9.6], look: [0, 3.0, 0], fov: 46 }], t => { A.forEach(([m, fa], i) => { m.userData.grow((t - 0.03 - i * .16) / .42); m.rotation.z = -t * 1.2; fa.scale.setScalar(popIn(t, 0.51 + i * .12)); }); });
}
