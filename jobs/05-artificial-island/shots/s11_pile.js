// Kuppa perigi perigi: below the water the sand pile grows and grows.
import { THREE, Wd, clamp01, dots, fish, h1, mesh, run, sandMat, section } from './sea.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = section(stage, { bed: -5 }); const P = mesh(new THREE.ConeGeometry(1, 1, 48), sandMat(5), 0, 0, -1.6); scene.add(P); const d = dots(scene, 300, { r: .09, color: '#f0c96f', glow: .25 }); const F = [fish(.8), fish(.8, '#ffd23c')]; scene.add(...F);
  return run(stage, dur, [{ t: 0, pos: [0, -1.6, 10.6], look: [0, -2.0, 0], fov: 46 }, { t: dur, pos: [0, -1.2, 10], look: [0, -1.6, 0], fov: 46 }], t => { wv(t); const k = .25 + .68 * clamp01(t / (dur - .1)); const h = 5 * k; P.scale.set(1 + 2.6 * k, h, 1.4); P.position.y = -5 + h / 2; for (let i = 0; i < 300; i++) { const u = (h1(i) + t * 1.6) % 1; d.put(i, (h1(i + 40) - .5) * (.7 + u), .9 - u * (5.9 - h), -.3 + (h1(i + 80) - .5) * .4, 1); } F[0].position.set(1.9, -2.2 + .1 * Math.sin(t * 5), -.2); F[1].position.set(-1.8, -3 + .1 * Math.sin(t * 6), -.2); F[1].scale.x = -1; });
}
