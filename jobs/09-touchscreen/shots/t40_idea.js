// Ee idea kottadi kaadu, aravai ella kritame: the calendar flips back sixty years to 1965.
import { Wd, actor, bubble, canvasTex, clamp01, counter, decal, eyes, room, rr, run, zoomIn } from './touch.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const c = decal(canvasTex(640, 640, g => { rr(g, 20, 50, 600, 570, 40, '#ffffff', '#1c1612', 18); }), 3.0, 3.0, { lit: 1 }); c.position.set(.1, 4.6, .2); scene.add(c); const hd = bubble('YEAR', 2.75, .75, { px: 230, bg: '#e01b1b', fg: '#fff' }); hd.position.set(.1, 5.55, .35); scene.add(hd); const n = counter(2.6, 1.35, '#ffffff', '#1c1612'); n.position.set(.1, 4.35, .35); scene.add(n); const a = await actor(stage, 'pinni', { a: { eyes: 'dot', brow: 'up', mouth: 'smile', pose: 'shrug' }, b: { eyes: 'shock', brow: 'up', mouth: 'open', pose: 'shrug' } }, [0, 0, 2.0], 2.3);
  return run(stage, dur, zoomIn(dur, 2.65, 10.2, 9.4), t => { const u = clamp01((t - 0.67) / .85); n.userData.set(String(Math.round(2026 - 61 * u))); c.rotation.z = u > 0 && u < 1 ? .04 * Math.sin(t * 40) : 0; a.set(u >= 1 ? 'b' : 'a'); a.bob(t, .06, 9); });
}
