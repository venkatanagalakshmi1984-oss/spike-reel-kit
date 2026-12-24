// Daaniki kallu levu, mukku koodaa ledu: big eyes and a big nose are held up to the phone and crossed out.
import { Wd, cross, eyes, nose, phone, popIn, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const p = phone(1.12); p.position.set(0, 3.7, -.3); p.userData.mood('none'); scene.add(p); const e = eyes(1.55); scene.add(e); const n = nose(.95); scene.add(n); const x1 = cross(1.35), x2 = cross(1.35); scene.add(x1, x2); x1.position.set(0, 4.45, 1.1); x2.position.set(0, 3.05, 1.1);
  return run(stage, dur, zoomIn(dur, 3.35, 9.8, 9.0), t => { e.scale.setScalar(popIn(t, 0.43)); e.position.set(0, 4.45, .7); n.scale.setScalar(popIn(t, 1.35)); n.position.set(0, 3.05, .7); x1.scale.setScalar(popIn(t, 0.81)); x2.scale.setScalar(popIn(t, 1.83)); p.rotation.z = t > 0.81 ? .03 * Math.sin(t * 20) * Math.exp(-(t - 0.81) * 2) : 0; });
}
