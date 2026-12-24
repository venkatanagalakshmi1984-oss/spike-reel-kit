// Kaani aa sound-ki bhayapadi maa baabaai: Babai backs away from the toilet, trembling.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.25 } = {}) {
  const stage = Wd.makeStage(); lav(stage); const a = await actor(stage, 'babai', { a: { eyes: 'wide', brow: 'worried', pose: 'down', sweat: true }, b: { eyes: 'shock', brow: 'worried', pose: 'shrug', sweat: true } }, [.4, 0, .5], 2.2);
  return run(stage, dur, [{ t: 0, pos: [-.5, 1.7, 4.7], look: [.15, 1.2, -.2], fov: 46 }, { t: dur, pos: [.0, 1.75, 3.7], look: [.28, 1.45, 0], fov: 44 }], t => { a.set(t < .8 ? 'a' : 'b'); a.card.position.x = .4 + (Math.floor(t * 12) % 2) * .022; a.bob(t, .015, 12); });
}
