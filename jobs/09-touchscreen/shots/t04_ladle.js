// Chekka garite to nokkaadu, silent: now a wooden ladle from the kitchen; the phone keeps sleeping.
import { REACH, Wd, actor, bubble, eyes, ladle, phone, popIn, room, run, zoomIn } from './touch.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(); p.position.set(.95, 3.52, .2); p.userData.screen('off'); scene.add(p); const q = ladle(2.3); scene.add(q); const b = bubble('SILENT', 2.3, .8, { px: 260 }); b.position.set(.75, 5.75, .8); scene.add(b); const a = await actor(stage, 'babai', { a: { eyes: 'wide', brow: 'angry', mouth: 'shout', arms: REACH }, b: { eyes: 'half', brow: 'worried', mouth: 'wavy', arms: REACH, sweat: true } }, [-1.45, 0, 1.0], 2.7);
  return run(stage, dur, zoomIn(dur, 3.1, 10, 9.3), t => { const on = t < 1.40; const k = on ? Math.abs(Math.sin(t * 9)) : .2; q.position.set(.15 - .3 * k, 2.75 + .25 * k, 1.3); q.rotation.z = Math.PI + .1 - .3 * k; p.position.x = .95 + (on && k < .25 ? .06 : 0); a.set(on ? 'a' : 'b'); a.bob(t, .05, 10); b.scale.setScalar(popIn(t, 1.48)); }, { shake: t => t < 1.40 && Math.abs(Math.sin(t * 9)) < .25 ? .03 : 0 });
}
