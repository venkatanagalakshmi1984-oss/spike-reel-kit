// okka glassu!: board flips to 1 GLASS, crowd goes wild.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage(); airport(stage); const b = board(); b.position.set(0, 1.2, -4); stage.scene.add(b); const c = await crowd(stage, 18, { cz: .6, w: 7, rows: 3, happy: true });
  return run(stage, dur, [{ t: 0, pos: [0, 2.7, 7.4], look: [0, 2.9, -4], fov: 48 }, { t: dur, pos: [0, 2.6, 9.2], look: [0, 2.6, -4], fov: 50 }], t => { b.userData.show(t, [[0, '2'], [.38, 'glass']]); c.tick(t, t > .35 ? .3 : .02); });
}
