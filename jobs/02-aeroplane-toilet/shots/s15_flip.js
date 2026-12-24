// aidu, rendu: macro on the number flipping 10 > 5 > 2.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.02 } = {}) {
  const stage = Wd.makeStage(); airport(stage); const b = board(); b.position.set(0, 0, -3); stage.scene.add(b);
  return run(stage, dur, [{ t: 0, pos: [.5, 3.3, 3.7], look: [0, 3.25, -3], fov: 48 }, { t: dur, pos: [-.2, 3.3, 3.0], look: [0, 3.2, -3], fov: 48 }], t => b.userData.show(t, [[0, '10'], [.36, '5'], [1.34, '2']]));
}
