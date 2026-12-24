// Tarvata, ave neellani tippi tippi vaadadu: same water racing round a loop of pipe above the toilet.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; airport(stage, {});
  const tl = toilet('home'); tl.position.set(.75, 0, -.5); tl.scale.setScalar(1.1); scene.add(tl);
  const ring = new THREE.CatmullRomCurve3([[.75, .5, .15], [1.75, .35, 0], [2.0, 1.8, -.2], [1.6, 3.1, -.3], [.75, 3.4, -.3], [-.1, 3.1, -.3], [-.4, 2.6, -.4], [.3, 2.0, -.4], [.75, 1.3, -.2]].map(p => V(...p)), true, 'catmullrom', .4);
  const gl = mesh(new THREE.TubeGeometry(ring, 140, .15, 16, true), new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: .16, roughness: .05, depthWrite: false })); gl.castShadow = false; gl.userData.billboard = true; scene.add(gl);
  const d = dots(scene, 90, { r: .11, color: '#2f9bff', glow: .12 }); const g2 = new THREE.Color();
  const p = puffs(scene, 10, '#8bbf2a', .7);
  const a = await actor(stage, 'engineer', { idle: { eyes: 'dot', brow: 'smug', mouth: 'smirk', pose: 'point' }, ew: { eyes: 'half', brow: 'worried', mouth: 'wavy', pose: 'hips', sweat: true } }, [-.75, 0, .5]);
  return run(stage, dur, [{ t: 0, pos: [0, 1.7, 7.2], look: [.4, 1.7, -.5], fov: 48 }, { t: dur, pos: [.6, 1.7, 6.5], look: [.4, 1.7, -.5], fov: 48 }], t => {
    a.set(t < 1.7 ? 'idle' : 'ew'); a.bob(t, .02); const u = clamp01(t / dur); d.m.material.color.set('#2f9bff').lerp(g2.set('#6d8f1e'), u); d.m.material.emissive.copy(d.m.material.color);
    for (let i = 0; i < 90; i++) { const q = ring.getPointAt((i / 90 + t * .45) % 1); d.put(i, q.x, q.y, q.z, .8 + .3 * h1(i)); }
    p.forEach((s, i) => { const k = (h1(i) + t * .5) % 1; s.position.set(.75 + (h1(i + 3) - .5), 1 + k * 1.8, .2); s.material.opacity = u * Math.sin(k * Math.PI) * .7; }); });
}
