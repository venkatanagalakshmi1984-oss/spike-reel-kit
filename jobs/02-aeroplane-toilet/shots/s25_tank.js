// Venakunna tank-lo aagipotundi: push in on the sealed tank at the back of the plane.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.05 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const c = cutaway(stage); clouds(stage, 14); const lock = new THREE.Group(); lock.add(box(.7, .58, .16, '#ffcf33', 0, 0, 0, { metalness: .4, roughness: .3 })); const sh = mesh(new THREE.TorusGeometry(.23, .06, 12, 30, Math.PI), M('#dfe5ea', { metalness: .9, roughness: .2 }), 0, .27, 0); lock.add(sh); lock.add(cyl(.08, .04, '#1c1612', 0, 0, .09)); lock.children[2].rotation.x = Math.PI / 2; lock.position.set(-4, -.98, 1.25); scene.add(lock);
  return run(stage, dur, [{ t: 0, pos: [2.6, 2.4, 14], look: [-1.5, .1, 0], fov: 46 }, { t: dur, pos: [-3.4, .5, 6.6], look: [-3.9, -.45, 0], fov: 46 }], t => { lock.scale.setScalar(popIn(t, 1.1)); sh.position.y = t > 1.45 ? .27 : .42; });
}
