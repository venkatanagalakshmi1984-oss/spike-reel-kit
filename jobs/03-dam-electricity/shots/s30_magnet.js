// daanto paatu copper teegala madhya magnet tirugutundi: big N-S magnet spins inside a ring of copper coils.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  blueSky(stage); scene.add(box(40, .3, 40, '#56636f', 0, -1.4, 0)); const G = generator(); G.g.position.y = .2; scene.add(G.g); scene.add(box(40, 24, .4, '#6d8294', 0, 6, -9)); const m = sign('MAGNET', 2.3, .66, { bg: '#c81d2e', px: 200 }), cu = sign('COPPER', 2.3, .66, { bg: '#c05f1a', px: 200 }); m.position.set(-.95, 3.0, 0); cu.position.set(1.1, 3.9, -1); scene.add(m, cu);
  return run(stage, dur, [{ t: 0, pos: [3.5, 8.6, 9], look: [0, .9, 0], fov: 46 }, { t: dur, pos: [-2.4, 7.0, 9.4], look: [0, 1.1, 0], fov: 46 }], t => { G.rot.rotation.y = -t * 5.2; cu.scale.setScalar(popIn(t, 1.13)); m.scale.setScalar(popIn(t, 2.19)); for (const s of [m, cu]) s.rotation.y = Math.atan2(stage.camera.position.x - s.position.x, stage.camera.position.z - s.position.z); });
}
