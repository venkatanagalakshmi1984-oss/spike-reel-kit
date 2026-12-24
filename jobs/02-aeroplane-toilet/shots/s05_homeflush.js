// Engineer mundu, intlo lanti flush pettadu: engineer proudly shows a home toilet and a huge water tank by the plane.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage(); airport(stage, { hq: true }); const { scene } = stage;
  const tl = toilet('home'); tl.position.set(.75, 0, -.4); tl.rotation.y = -.35; tl.scale.setScalar(1.15); scene.add(tl);
  const tk = waterTank(1.25, 3.6); tk.position.set(1.1, 3.6, -3.4); tk.rotation.y = .15; scene.add(tk); for (const x of [-.2, 2.4]) for (const z of [-2.8, -4]) scene.add(cyl(.09, 2.5, '#59636b', x, 1.25, z));
  scene.add(tube([[1.1, 2.4, -3], [1.2, 1.9, -2.2], [1.05, 1.5, -1.4]], .09, '#c9ced3'));
  const a = await actor(stage, 'engineer', { idle: { eyes: 'dot', brow: 'up', mouth: 'smile', pose: 'hips' }, show: { eyes: 'happy', brow: 'up', mouth: 'grin', arms: [[-60, 150, -90, 230, -92, 300], [60, 150, 130, 130, 190, 150]] } }, [-.75, 0, .1]);
  return run(stage, dur, [{ t: 0, pos: [-1.2, 1.3, 5.2], look: [-.3, 1.5, -.5], fov: 46 }, { t: dur, pos: [-.4, 1.9, 7.4], look: [.2, 1.9, -1], fov: 46 }], t => { a.set(t < 1.25 ? 'idle' : 'show'); a.bob(t, .03); });
}
