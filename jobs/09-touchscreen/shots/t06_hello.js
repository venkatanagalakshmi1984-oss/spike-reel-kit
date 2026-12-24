// Hello boss andi: the phone grins at the finger; Baabai throws his arms up.
import { Wd, actor, bubble, eyes, phone, popIn, room, run, zoomIn } from './touch.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(); scene.add(p); p.userData.mood('happy'); const b = bubble('HELLO BOSS!', 3.4, .95, { px: 165, bg: '#ffd23c' }); b.position.set(.1, 6.0, .7); scene.add(b); const a = await actor(stage, 'babai', { a: { eyes: 'shock', brow: 'up', mouth: 'open', pose: 'shrug' }, b: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'wave' } }, [-1.2, 0, 1.3], 2.7);
  return run(stage, dur, zoomIn(dur, 3.2, 10, 9.4), t => { b.scale.setScalar(popIn(t, 0.10)); p.position.set(.95, 3.52 + .16 * Math.abs(Math.sin(t * 8)), .2); p.rotation.z = .08 * Math.sin(t * 8); a.set(t > 0.90 ? 'b' : 'a'); a.bob(t, .1, 9); });
}
