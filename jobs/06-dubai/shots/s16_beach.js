// Beach chaalaledani: a beach so tiny that everybody is squashed together.
import { M, THREE, Wd, bubble, crowd, cyl, isle, mesh, popIn, run, sea } from './dubai.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const I = isle(1.9, .5); I.position.y = -.1; scene.add(I); const c = await crowd(stage, 9, { cx: -.1, cz: .8, w: 2.6, rows: 3, happy: false, y: .32, dz: .6 }); const u = new THREE.Group(); u.position.set(0, .3, -.9); scene.add(u); u.add(cyl(.06, 3.6, '#f4f1ea', 0, 1.8, 0)); const um = mesh(new THREE.ConeGeometry(1.7, .8, 8, 1), M('#e63946', { flatShading: true }), 0, 3.6, 0); u.add(um); const lb = bubble('NO SPACE!', 2.6, .75, { px: 210, bg: '#ffbe0b' }); lb.position.set(0, 5.0, .4); scene.add(lb);
  return run(stage, dur, [{ t: 0, pos: [0, 3.2, 10.6], look: [0, 2.6, 0], fov: 46 }, { t: dur, pos: [0, 3.0, 9.6], look: [0, 2.6, 0], fov: 46 }], t => { wv(t); c.tick(t, .08); lb.scale.setScalar(popIn(t, 0.43)); });
}
