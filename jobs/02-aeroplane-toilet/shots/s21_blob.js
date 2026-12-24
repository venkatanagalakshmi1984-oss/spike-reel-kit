// mottam laakkellipotundi: camera rides behind the pipe as everything shoots into the TANK.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 1.55 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const c = cutaway(stage); clouds(stage, 14); const d = dots(scene, 150, { r: .06, color: '#ffb52e', glow: .6 });
  const B = [0, 1, 2, 3].map(i => { const m = i === 2 ? mesh(new THREE.CylinderGeometry(.13, .13, .16, 20), M('#ffffff', { emissive: '#ffffff', emissiveIntensity: .5 })) : mesh(new THREE.SphereGeometry(.14 - i * .01, 20, 14), M('#7a4a22', { roughness: .4, emissive: '#a0622c', emissiveIntensity: .6 })); scene.add(m); m.castShadow = m.receiveShadow = false; return m; });
  return run(stage, dur, [{ t: 0, pos: [-.6, -.4, 7.6], look: [-1.0, -.8, 0], fov: 46 }, { t: dur, pos: [-3.2, -.2, 7.0], look: [-3.3, -.6, 0], fov: 46 }], t => {
    B.forEach((m, i) => { const k = clamp01((t - .05 - i * .1) / .85) * .72 + .28; const p = c.path.getPointAt(Math.min(1, k)); m.position.copy(p); m.rotation.set(t * 12, t * 9, 0); m.visible = k < .995 && k > .285; }); const q = clamp01((t - .85) / .4); const s = 1 + .13 * Math.sin(q * Math.PI * 3) * (1 - q); c.tank.scale.set(s, 2 - s, s);
    for (let i = 0; i < 150; i++) { const k = .28 + ((h1(i) + t * 1.7) % 1) * .72; const p = c.path.getPointAt(k); d.put(i, p.x + (h1(i + 5) - .5) * .16, p.y + (h1(i + 55) - .5) * .16, p.z + (h1(i + 95) - .5) * .16, .7); } });
}
