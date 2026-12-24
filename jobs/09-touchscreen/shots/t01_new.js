// Maa baabai kotta phone konnaadu: Baabai proudly shows a giant new phone with a sleeping face.
import { REACH, Wd, actor, dots, eyes, h1, phone, popIn, room, run, zoomIn } from './touch.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(); scene.add(p); const st = dots(scene, 40, { r: .07, color: '#ffe14a', glow: .7 }); const a = await actor(stage, 'babai', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', arms: REACH }, b: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'shrug' } }, [-1.2, 0, 1.3], 2.7);
  return run(stage, dur, zoomIn(dur, 3.0, 10, 9.2), t => { const k = popIn(t, .12, .3); p.scale.setScalar(k); p.position.set(.95, 3.52 + .06 * Math.sin(t * 5), .2); p.rotation.y = -.25 + .25 * Math.sin(t * 3); a.set(t > 1.34 ? 'b' : 'a'); a.bob(t, .1, 10); for (let i = 0; i < 40; i++) { const u = (h1(i) + t * .8) % 1, q = h1(i + 9) * 6.28; st.put(i, .95 + Math.cos(q) * (.9 + u * .9), 3.5 + Math.sin(q) * (1.6 + u * .8), .1, (1 - u) * k + .001); } });
}
