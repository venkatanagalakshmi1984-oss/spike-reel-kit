// Phone antundi, nuvvevaro naaku teleedu: the snooty phone turns away from Baabai.
import { HOLD, WHO, Wd, actor, bubble, eyes, phone, popIn, room, run, zoomIn } from './touch.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(1.05); scene.add(p); const b = bubble('WHO ARE YOU?', 3.3, .8, { px: 150 }); b.position.set(.1, 5.9, .9); scene.add(b); const a = await actor(stage, 'babai', { a: { eyes: 'dot', brow: 'up', mouth: 'tache', pose: 'wave', hat: 'flat', hatColor: '#e8453c' }, b: { eyes: 'shock', brow: 'worried', mouth: 'open', arms: HOLD, hat: 'flat', hatColor: '#e8453c' } }, [-1.2, 0, 1.3], 2.7);
  return run(stage, dur, zoomIn(dur, 2.9, 10, 9.3), t => { const o = t > 0.91; p.position.set(.95, 3.6, .2); p.rotation.y = o ? .55 + .06 * Math.sin(t * 9) : 0; p.rotation.z = o ? -.08 : 0; p.userData.mood(o ? 'worry' : 'calm'); b.scale.setScalar(popIn(t, 0.91)); a.set(t > 1.27 ? 'b' : 'a'); a.bob(t, .04); });
}
