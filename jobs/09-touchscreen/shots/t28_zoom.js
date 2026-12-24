// Vaallu dooram jarigite, photo peddadavutundi: the two fingers move apart and Taatayya's photo grows huge.
import { Wd, clamp01, finger, phone, photo, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const p = phone(1.55); p.position.set(0, 3.8, -.6); p.userData.screen('photo'); p.userData.mood('none'); scene.add(p); const ph = photo(1.0); ph.position.set(0, 4.2, .2); scene.add(ph); const F = [-1, 1].map(() => { const f = finger('happy', .8); scene.add(f); return f; });
  return run(stage, dur, zoomIn(dur, 3.6, 10.2, 9.6), t => { const u = Wd.ease(clamp01((t - 0.29) / 1.0)); ph.scale.setScalar(1 + 2.0 * u); F.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(s * (.35 + .72 * u), 3.6 + s * (.1 + .9 * u) - .3, .9); f.rotation.z = -s * .5; }); });
}
