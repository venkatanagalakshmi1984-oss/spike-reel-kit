// toilet-lo neellu teeseste... flush inka baaga: passenger stares at a dry toilet, presses flush, WHOOSH.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage(); const L = lav(stage);
  const a = await actor(stage, 'guy', { look: { eyes: 'half', brow: 'worried', mouth: 'frown', pose: 'hips' }, press: { eyes: 'dot', brow: 'worried', mouth: 'wavy', arms: [[-60, 150, -110, 120, -160, 85], [60, 150, 90, 230, 92, 300]] }, wow: { eyes: 'shock', brow: 'up', mouth: 'open', pose: 'shrug', sweat: true } }, [-.5, 0, .15], 2.15);
  const d = dots(stage.scene, 60, { r: .028, color: '#8fe3ff' });
  return run(stage, dur, [{ t: 0, pos: [.3, 2.2, 5.0], look: [-.2, 1.15, -.3], fov: 46 }, { t: dur, pos: [.2, 2.05, 4.3], look: [-.2, 1.15, -.3], fov: 46 }], t => {
    a.set(t < .75 ? 'look' : t < 1.4 ? 'press' : 'wow'); a.bob(t, t > 1.4 ? .07 : .01, 14); L.btn.position.z = t > 1.1 && t < 1.5 ? -.94 : -.9;
    for (let i = 0; i < 60; i++) { const k = ((t - 1.35) * 1.7 + h1(i)) % 1; const on = t > 1.35; const r = 1.2 * (1 - k) + .04, an = h1(i + 99) * 6.28 + k * 9; d.put(i, Math.cos(an) * r, .4 + 1.5 * (1 - k) * h1(i + 7) + .1, -.45 + Math.sin(an) * r * .8, on ? 1 : 0.0001); }
  }, { shake: t => t > 1.35 && t < 2.2 ? .012 : 0 });
}
