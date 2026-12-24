// Isuka, ontelu: camels pop up one after another.
import { Wd, camel, desert, popIn, run } from './dubai.js';
export async function build({ dur = 1.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  desert(stage); const C = [[-.95, 0, 0, 2.5], [1.0, 0, .3, 2.2], [0, 0, 2.1, 1.7]].map(([x, y, z, s], i) => { const c = camel(s, i === 1 ? 'flat' : 'happy'); c.position.set(x, s * .42, z); if (i === 1) c.scale.x = -1; scene.add(c); return [c, s, i === 1 ? -1 : 1]; });
  return run(stage, dur, [{ t: 0, pos: [0, 2.3, 8.8], look: [0, 1.6, 0], fov: 46 }, { t: dur, pos: [0, 2.2, 8], look: [0, 1.6, 0], fov: 46 }], t => { C.forEach(([c, s, d], i) => { const k = popIn(t, 0.13 + i * .28); c.scale.set(d * k, k, 1); c.position.y = s * .42 * k + Math.abs(Math.sin(t * 9 + i)) * .07; c.rotation.z = Math.sin(t * 9 + i) * .04; }); });
}
