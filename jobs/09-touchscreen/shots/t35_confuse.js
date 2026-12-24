// Phone confuse: icons fly round the dizzy phone.
import { Wd, bubble, drops, phone, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 0.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const r = drops(scene, 120); const p = phone(1.1); scene.add(p); p.userData.mood('shout'); const Q = ['?', '!', '?', '#', '?', '!'].map((s, i) => { const b = bubble(s, .75, .75, { px: 760, bg: ['#ffd23c', '#ff5d5d', '#3ddc84'][i % 3] }); scene.add(b); return b; });
  return run(stage, dur, zoomIn(dur, 3.35, 9.6, 8.9), t => { r(t); p.position.set(0, 3.55, -.2); p.rotation.z = .16 * Math.sin(t * 15); Q.forEach((b, i) => { const a = t * 5 + i * 1.047; b.position.set(Math.cos(a) * 1.65, 3.8 + Math.sin(a) * 2.2, 1); }); }, { shake: () => .02 });
}
