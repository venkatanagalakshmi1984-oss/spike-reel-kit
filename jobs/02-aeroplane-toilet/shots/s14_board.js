// Flush-ki padi litres ani choopinche board: big LITRES PER FLUSH board stuck on 10, crowd staring up.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage(); airport(stage); const b = board(); b.position.set(0, 0, -3); stage.scene.add(b);
  const a = await actor(stage, 'engineer', { a: { eyes: 'shades', brow: 'none', mouth: 'smirk', pose: 'point' } }, [-1.35, 0, -1.3]); const c = await actor(stage, 'lady', { a: { eyes: 'half', brow: 'angry', mouth: 'frown', pose: 'hips' } }, [1.35, 0, -1.3], 2.0);
  return run(stage, dur, [{ t: 0, pos: [-2.4, 1.6, 9], look: [0, 2.7, -3], fov: 50 }, { t: dur, pos: [.3, 2.4, 7.2], look: [0, 2.7, -3], fov: 48 }], t => { a.bob(t); c.bob(t, .02, 5); });
}
