// lopali gaali bayatiki doosukeltoo: cutaway, cabin air blasts into the toilet and down the pipe.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 1.94 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const c = cutaway(stage); clouds(stage, 14);
  const a = await actor(stage, 'guy', { a: { eyes: 'shock', brow: 'up', mouth: 'open', pose: 'shrug', sweat: true } }, [.75, -.93, .55], 2.2); a.tilt = .1;
  const d = dots(scene, 230, { r: .075, color: '#ffb52e', glow: .6 });
  return run(stage, dur, [{ t: 0, pos: [1.2, 1.6, 11.5], look: [-.4, -.1, 0], fov: 46 }, { t: dur, pos: [-1.6, .4, 10.5], look: [-1.5, -.5, 0], fov: 46 }], t => { a.bob(t, .05, 15);
    for (let i = 0; i < 230; i++) { const k = (h1(i) + t * 1.15) % 1; const p = c.path.getPointAt(k); const s = Math.max(.07, .95 * (1 - k * 3.6)); p.x += (h1(i + 300) - .35) * s * 1.3; p.y += (h1(i + 500) - .3) * s * 1.5; p.z += (h1(i + 700) - .4) * s; d.put(i, p.x, p.y, p.z, k > .3 ? .8 : 1); } }, { shake: () => .012 });
}
