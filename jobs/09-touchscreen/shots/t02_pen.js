// Pennu to nokkaadu: he pokes the phone with a pen, again and again.
import { REACH, Wd, actor, eyes, pen, phone, room, run, zoomIn } from './touch.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(); p.position.set(.95, 3.52, .2); p.userData.screen('off'); scene.add(p); const q = pen(1.7); scene.add(q); const a = await actor(stage, 'babai', { a: { eyes: 'dot', brow: 'up', mouth: 'tache', arms: REACH } }, [-1.45, 0, 1.0], 2.7);
  return run(stage, dur, zoomIn(dur, 3.0, 9.6, 9.0), t => { const k = Math.abs(Math.sin(t * 11)); q.position.set(.35 - .35 * k, 2.55, 1.3); q.rotation.z = Math.PI + .12; p.rotation.y = -.06 * (1 - k); a.bob(t, .04); });
}
