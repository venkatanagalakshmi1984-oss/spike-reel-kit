// Goru to nokkinaa ante: a long red nail goes tick tick on the glass; still nothing.
import { Wd, cross, finger, phone, popIn, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const p = phone(1.2); p.position.set(0, 3.5, -.2); p.userData.screen('off'); scene.add(p); const f = finger('nail', 1.3); scene.add(f); const x = cross(1.7); x.position.set(-.95, 4.75, 1.4); scene.add(x);
  return run(stage, dur, zoomIn(dur, 3.35, 9.6, 8.9), t => { const k = Math.abs(Math.sin(t * 13)); f.position.set(.35, 2.75 + .35 * k, .9); f.rotation.z = -.22; x.scale.setScalar(popIn(t, 0.80)); });
}
