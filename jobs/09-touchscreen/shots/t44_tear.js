// Photo peragaledu, paper chirigindi: the photo does not grow; the newspaper rips in two in his hands.
import { Wd, actor, bubble, clamp01, dots, eyes, h1, newspaper, popIn, room, run, zoomIn } from './touch.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const w = newspaper(2.7); scene.add(w); const b = bubble('CHARRR!', 2.7, .9, { px: 220, bg: '#e01b1b', fg: '#fff' }); b.position.set(0, 5.45, 1.6); scene.add(b); const D = dots(scene, 50, { r: .06, color: '#f3eedd', glow: .5 }); const a = await actor(stage, 'tata', { a: { eyes: 'half', brow: 'angry', arms: [[-60, 150, -130, 100, -120, 0], [60, 150, 130, 100, 120, 0]] }, b: { eyes: 'shock', brow: 'worried', arms: [[-60, 150, -150, 120, -190, 10], [60, 150, 150, 120, 190, 10]] } }, [0, 0, 1.0], 3.0);
  return run(stage, dur, zoomIn(dur, 2.85, 10, 9.2), t => { const u = clamp01((t - 0.97) / .3); w.position.set(0, 4.55, .7); w.scale.set(1 + (u ? 0 : .03 * Math.sin(t * 30)), 1, 1); w.userData.tear(u * .85); a.set(u > 0 ? 'b' : 'a'); b.scale.setScalar(popIn(t, 1.21)); for (let i = 0; i < 50; i++) { const q = clamp01((t - 0.97) / .8), k = h1(i) * 6.28; D.put(i, Math.cos(k) * q * 2.2 * h1(i + 3), 4.6 + Math.sin(k) * q * 1.4 - 1.5 * q * q, 1.4, q > 0 && q < 1 ? 1 : .001); } }, { shake: t => t > 0.97 && t < 1.27 ? .07 : 0 });
}
