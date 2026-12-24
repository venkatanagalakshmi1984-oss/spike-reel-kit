// Choodandi, oka airline-ki pedda talanoppi: airline boss outside the HQ, holding his head.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 3 } = {}) {
  const stage = Wd.makeStage(); const A = airport(stage);
  const hold = [[-60, 150, -140, 90, -92, 0], [60, 150, 140, 90, 92, 0]];
  const a = await actor(stage, 'boss', { idle: { eyes: 'half', brow: 'worried', mouth: 'frown', pose: 'hips' }, ache: { eyes: 'wide', brow: 'worried', mouth: 'wavy', sweat: true, arms: hold }, ache2: { eyes: 'half', brow: 'worried', mouth: 'open', sweat: true, arms: hold } }, [-.5, 0, 0]);
  return run(stage, dur, [{ t: 0, pos: [-3, 9, 17], look: [0, 7, -20], fov: 52 }, { t: dur * .55, pos: [-.6, 1.7, 6.2], look: [-.1, 2.1, -4], fov: 50 }, { t: dur, pos: [-.5, 1.5, 4.5], look: [-.3, 1.65, -4], fov: 50 }], t => { a.set(t < 1.5 ? 'idle' : Math.floor(t * 5) % 2 ? 'ache' : 'ache2'); a.bob(t, .03); });
}
