// Appudu chip ane polisu vastaadu: a green microchip with a police cap and a big moustache marches in.
import { Wd, chip, clamp01, inside, run, siren, spark, zoomIn } from './touch.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const c = chip('happy', 3.3); scene.add(c); const s = siren(); s.scale.setScalar(1.3); scene.add(s); const G = [-1.25, 1.25].map(x => { const q = spark('happy', .85, true); q.position.set(x, 1.95, 1.2); scene.add(q); return q; });
  return run(stage, dur, zoomIn(dur, 3.6, 10.2, 9.0), t => { const u = Wd.ease(clamp01(t / .75)); c.position.set(-5 + 5 * u, 4.1 + .15 * Math.abs(Math.sin(t * 10)), .3); c.rotation.z = .08 * Math.sin(t * 10) * (1.2 - u); s.position.set(c.position.x, c.position.y + 2.0, .3); s.userData.blink(t); G.forEach((q, i) => q.position.y = 1.95 + .08 * Math.sin(t * 9 + i)); });
}
