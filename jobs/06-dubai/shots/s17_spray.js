// Samudramlo isuka posi: a big ship sprays an arc of sand into the sea.
import { Wd, clamp01, isle, run, sea, ship, spray } from './dubai.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const s = ship({ load: 1.2, face: 'shout' }); s.position.set(-2.75, 0, 0); s.scale.setScalar(.62); scene.add(s); const sp = spray(scene, 900, .1); const I = isle(1.2, .5); I.position.set(2.0, 0, 0); scene.add(I);
  return run(stage, dur, [{ t: 0, pos: [0, 3.2, 13.6], look: [0, 2.5, 0], fov: 46 }, { t: dur, pos: [0, 3.0, 12.4], look: [0, 2.4, 0], fov: 46 }], t => { wv(t); sp(t, clamp01(t / .2), [0, 1.95, 0], [2.0, .5, 0], 2.1, 1.0); const k = clamp01(t / dur); I.scale.set(.5 + .5 * k, .5 + .7 * k, .5 + .5 * k); });
}
