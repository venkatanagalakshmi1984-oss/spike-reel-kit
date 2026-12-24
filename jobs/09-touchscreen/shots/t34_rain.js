// Vaana chinukulu padite: rain starts; fat drops jump on the phone's face.
import { Wd, buddy, clamp01, drops, phone, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const r = drops(scene, 160); const p = phone(1.15); p.position.set(0, 3.5, -.2); scene.add(p); p.userData.mood('worry'); const B = [[-.55, 4.5, .1], [.5, 3.6, .45], [-.3, 2.7, .75]].map(([x, y, at]) => { const b = buddy('drop', 'happy', .95); scene.add(b); return [b, x, y, at]; });
  return run(stage, dur, zoomIn(dur, 3.35, 9.8, 9.2), t => { r(t); B.forEach(([b, x, y, at]) => { const u = clamp01((t - at) / .35); b.position.set(x, 8 - (8 - y) * u * u, .8); b.scale.set(u < 1 ? .8 : 1 + .15 * Math.sin(t * 14), u < 1 ? 1.2 : 1 - .15 * Math.sin(t * 14), 1); }); p.position.x = .03 * Math.sin(t * 40); });
}
