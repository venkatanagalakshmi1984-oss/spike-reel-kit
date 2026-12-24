// Vimanam: airliner banks over the city toward the camera.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
import { downtown } from '/lib/sets.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage(); downtown(stage, { traffic: true }); blueSky(stage); stage.scene.children.forEach(o => { if (o.isSprite) o.userData.billboard = true; }); const p = airliner({ gear: false }); stage.scene.add(p); p.rotation.order = 'YXZ';
  return run(stage, dur, [{ t: 0, pos: [18, 74, 46], look: [2, 60, 0], fov: 50 }, { t: dur, pos: [15, 70, 38], look: [4, 60, 2], fov: 50 }], t => { p.position.set(-6 + 7 * t, 60, -6 + 5 * t); p.rotation.set(.16, -.75, .04); });
}
