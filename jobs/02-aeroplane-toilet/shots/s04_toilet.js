// toilet. (punchline: hero shot of the culprit, stink puffs)
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = .8 } = {}) {
  const stage = Wd.makeStage(); lav(stage); const p = puffs(stage.scene, 9, '#86c232', .55);
  return run(stage, dur, [{ t: 0, pos: [0, 1.75, 2.9], look: [0, .72, -.4], fov: 44 }, { t: dur, pos: [0, 1.6, 2.3], look: [0, .72, -.4], fov: 44 }], t => p.forEach((s, i) => { const k = (h1(i) + t * .6) % 1; s.position.set((h1(i + 5) - .5) * .8 + Math.sin(k * 7 + i) * .1, .75 + k * 1.3, -.2); s.material.opacity = Math.sin(k * Math.PI) * .8; }));
}
