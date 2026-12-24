// Photo ni rendu vellato zoom chesaadu: he puts two fingers on the paper photo and pulls hard.
import { Wd, bubble, clamp01, finger, newspaper, popIn, room, run, zoomIn } from './touch.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const w = newspaper(3.1); w.position.set(0, 3.85, .4); scene.add(w); const F = [-1, 1].map(() => { const f = finger('happy', .85); scene.add(f); return f; }); const b = bubble('ZOOM', 1.8, .72, { px: 330, bg: '#ffd23c' }); b.position.set(0, 6.15, 1.4); scene.add(b);
  return run(stage, dur, zoomIn(dur, 3.6, 9.8, 8.8), t => { const u = .5 - .5 * Math.cos(clamp01((t - 0.63) / 1.0) * 6.283 * 1.5); F.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(s * (.3 + .55 * u), 4.0 + s * .12 * u, 1.1); f.rotation.z = -s * .55; }); w.scale.x = 1 + .03 * u; b.scale.setScalar(popIn(t, 1.17)); });
}
