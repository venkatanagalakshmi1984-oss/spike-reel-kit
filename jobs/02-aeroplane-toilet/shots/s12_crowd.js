// Neekemaina pichcha?: furious crowd outside the airline.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 1.85 } = {}) {
  const stage = Wd.makeStage(); airport(stage); const c = await crowd(stage, 30, { cz: 0, w: 9, rows: 5 });
  const a = await actor(stage, 'boss', { a: { eyes: 'wide', brow: 'angry', mouth: 'shout', pose: 'point' }, b: { eyes: 'dot', brow: 'angry', mouth: 'open', pose: 'point' } }, [-.35, 0, 1.6], 2.2);
  return run(stage, dur, [{ t: 0, pos: [0, 2.6, 8.2], look: [0, 1.9, -3], fov: 48 }, { t: dur, pos: [-.1, 1.9, 5.7], look: [-.1, 1.75, -3], fov: 48 }], t => { c.tick(t); a.set(Math.floor(t * 7) % 2 ? 'a' : 'b'); a.bob(t, .09, 10); }, { shake: () => .01 });
}
