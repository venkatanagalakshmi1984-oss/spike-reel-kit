// Anduke pedda ship: the big dredger arrives with a confident face.
import { Wd, clamp01, h1, puffs, run, sea, ship } from './sea.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const s = ship({ load: 0 }); s.rotation.y = -.5; s.scale.setScalar(.72); scene.add(s); const pf = puffs(scene, 16, '#ffffff', .8);
  return run(stage, dur, [{ t: 0, pos: [2.5, 3.6, 17], look: [0, 2.2, 0], fov: 50 }, { t: dur, pos: [1.6, 3.0, 14.6], look: [.2, 2.0, 0], fov: 50 }], t => { wv(t); const u = Wd.ease(clamp01(t / 1.1)); s.position.set(-3.2 + 3.0 * u, .05 * Math.sin(t * 4), -2 + 2 * u); s.rotation.z = Math.sin(t * 3) * .02; pf.forEach((p, i) => { const k = (h1(i) + t * 1.3) % 1; p.position.set(s.position.x + 2.5 - k * 1.5, .2 + k * .4, s.position.z + 2.0 + (h1(i + 8) - .5)); p.material.opacity = (1 - k) * .8; p.scale.setScalar(.5 + k); }); });
}
