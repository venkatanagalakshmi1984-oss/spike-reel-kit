// Idi vini maa taatayya, newspaper lo: Taatayya looks closely at a photo in his newspaper.
import { REACH, Wd, actor, canvasTex, decal, eyes, newspaper, popIn, room, rr, run, zoomIn } from './touch.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const w = newspaper(2.2); w.position.set(.85, 3.45, .8); scene.add(w); const lb = decal(canvasTex(400, 400, g => { g.lineWidth = 16; g.strokeStyle = '#1c1612'; g.beginPath(); g.arc(200, 160, 120, 0, 7); g.fillStyle = '#ffe14a'; g.fill(); g.stroke(); rr(g, 150, 272, 100, 90, 14, '#aab2b8', '#1c1612', 14); }), 1.0, 1.0, { lit: 1 }); lb.position.set(-1.25, 3.95, 1.4); scene.add(lb); const a = await actor(stage, 'tata', { a: { eyes: 'dot', brow: 'flat', pose: 'hips' }, b: { eyes: 'happy', brow: 'smug', arms: REACH } }, [-1.3, 0, 1.3], 2.7);
  return run(stage, dur, zoomIn(dur, 3.05, 10, 9.2), t => { lb.scale.setScalar(popIn(t, 1.09)); a.set(t > 1.09 ? 'b' : 'a'); a.bob(t, .05); w.rotation.z = .03 * Math.sin(t * 5); });
}
