// Land ayyaka, truck vachchi khaali chestundi: toilet truck hooks a hose to the parked plane.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; airport(stage, { plane: false }); const p = airliner(); p.position.set(9.5, 0, -8.5); p.rotation.y = .12; scene.add(p); const tr = truck(); scene.add(tr);
  const hose = tube([[-1.7, 2.5, -.9], [-2.2, 3.6, -2.4], [-2.0, 3.9, -4.6], [-1.4, 3.7, -7.2]], .16, '#ff7a1a', { metalness: 0, roughness: .6 }); scene.add(hose);
  const a = await actor(stage, 'worker', { a: { eyes: 'dot', brow: 'flat', mouth: 'smile', pose: 'wave' }, b: { eyes: 'half', brow: 'worried', mouth: 'wavy', arms: [[-60, 150, -90, 230, -92, 300], [60, 150, 110, 120, 14, 24]] } }, [2.5, 0, 3.2]);
  return run(stage, dur, [{ t: 0, pos: [5, 5.4, 14.5], look: [0, 1.7, -4], fov: 50 }, { t: dur, pos: [1.8, 2.6, 13.5], look: [-.2, 2.5, -4], fov: 50 }], t => { const k = 1 - Wd.ease(clamp01(t / .95)); tr.position.x = -12 * k; hose.visible = t > 1.15; const w = Math.sin(t * 22) * .03 * (t > 1.2 ? 1 : 0); hose.position.y = w; tr.position.y = Math.abs(w) * .6; a.set(t < 1.4 ? 'a' : 'b'); a.bob(t); });
}
