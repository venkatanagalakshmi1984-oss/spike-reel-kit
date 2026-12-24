// Kaani velu pettagaane: a smiling finger comes down on the screen and the phone jumps awake.
import { M, THREE, Wd, clamp01, finger, mesh, phone, room, run, zoomIn } from './touch.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(1.12); p.position.set(0, 3.55, .1); p.userData.screen('off'); scene.add(p); const f = finger('happy', 1.05); scene.add(f); const R = [0, 1, 2].map(() => { const m = mesh(new THREE.TorusGeometry(.4, .035, 10, 50), M('#ffffff', { emissive: '#fff', emissiveIntensity: .2 })); m.castShadow = false; scene.add(m); return m; });
  return run(stage, dur, zoomIn(dur, 3.2, 9.4, 8.4), t => { const u = Wd.ease(clamp01(t / (1.01))); const on = t > 1.05; f.position.set(.15, 7.2 - 4.25 * u, 1.0); f.rotation.z = -.14; p.userData.screen(on ? 'idle' : 'off'); p.userData.mood(on ? 'shout' : 'calm'); p.position.y = 3.55 + (on ? .12 * Math.abs(Math.sin((t - 1.05) * 14)) : 0); R.forEach((m, i) => { const k = clamp01((t - 1.05 - i * .13) / .5); m.visible = k > 0 && k < 1; m.position.set(.15, 2.95, .5); m.scale.setScalar(.3 + k * 2.4); }); }, { shake: t => t > 1.05 && t < 1.28 ? .05 : 0 });
}
