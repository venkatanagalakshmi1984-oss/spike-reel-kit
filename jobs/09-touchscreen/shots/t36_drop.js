// Neeti chukkani koodaa velu anukuni, boss ki call chesestundi: a water drop sits on the screen and the phone rings the boss.
import { HOLD, Wd, actor, bubble, buddy, eyes, phone, popIn, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const p = phone(1.1); p.position.set(.75, 3.6, -.1); scene.add(p); const d = buddy('drop', 'happy', 1.05); d.position.set(.75, 3.75, .9); scene.add(d); const h = bubble('FINGER?', 2.2, .75, { px: 220 }); h.position.set(.6, 5.7, 1.0); scene.add(h); const a = await actor(stage, 'babai', { a: { eyes: 'dot', brow: 'up', mouth: 'tache', pose: 'hips' }, b: { eyes: 'shock', brow: 'worried', mouth: 'shout', arms: HOLD, sweat: true } }, [-1.25, 0, 1.3], 2.6);
  return run(stage, dur, zoomIn(dur, 2.8, 10, 9.0), t => { const o = t > 1.11; p.userData.screen(o ? 'call' : 'idle'); p.userData.mood(o ? 'none' : 'worry'); p.rotation.z = o ? .07 * Math.sin(t * 45) : 0; d.position.y = (o ? 3.3 : 3.0) + .1 * Math.abs(Math.sin(t * 9)); h.scale.setScalar(o ? .0001 : popIn(t, 0.43)); a.set(o ? 'b' : 'a'); a.bob(t, .06, 11); });
}
