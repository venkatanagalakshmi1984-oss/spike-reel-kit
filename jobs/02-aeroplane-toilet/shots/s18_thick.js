// vimanam lopala ottuga untundi: cutaway cabin packed with air dots, passengers comfy.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const c = cutaway(stage); clouds(stage, 14); const A = [];
  for (const [i, w] of [[0, 'guy'], [1, 'lady'], [2, 'boss']]) { A.push(await actor(stage, w, { a: { eyes: ['happy', 'dot', 'half'][i], mouth: 'smile', brow: 'flat', pose: 'wheel', seated: true } }, [2.4 + i * 1.6, -1.0, .35], 2.3)); }
  const d = dots(scene, 260, { r: .07, color: '#ffb52e', glow: .55 }); const o = dots(scene, 9, { r: .1, color: '#4fd2ff', glow: .7 });
  const lab = sign('PACKED AIR', 3.5, .8, { bg: '#e07b00', px: 150 }); lab.position.set(3.9, 3.35, .6); scene.add(lab);
  return run(stage, dur, [{ t: 0, pos: [5.6, 2.2, 13], look: [3.4, .3, 0], fov: 46 }, { t: dur, pos: [4.2, 1.2, 10.6], look: [3.7, .2, 0], fov: 46 }], t => { lab.scale.setScalar(popIn(t, .35)); A.forEach((a, i) => a.bob(t, .015, 5 + i));
    for (let i = 0; i < 260; i++) d.put(i, 1.6 + h1(i) * 6.4 + Math.sin(t * 5 + i) * .06, -.8 + h1(i + 300) * 2.9 + Math.cos(t * 6 + i * 2) * .06, -1.4 + h1(i + 600) * 1.9 * 1); for (let i = 0; i < 9; i++) o.put(i, ((h1(i) * 14 - t * 4 + 28) % 14) - 3, i % 2 ? 4 + h1(i + 9) * 2 : -3.4 - h1(i + 9) * 2, 1); });
}
