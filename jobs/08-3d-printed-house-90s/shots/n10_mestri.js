// Mestri maatram tala pattukunnaadu: the mason's own brick curve is a crooked mess; he holds his head.
import { Wd, actor, box, clamp01, h1, run, yard } from './ninety.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const B = Array.from({ length: 24 }, (_, i) => { const r = Math.floor(i / 6); const m = box(.6, .3, .42, i % 2 ? '#c2532d' : '#a8442f', -1.45 + (i % 6) * .58 + (h1(i) - .5) * .3 + (r % 2) * .15, .18 + r * .36, -.6 + Math.sin(i % 6) * .4); m.rotation.set(0, (h1(i + 2) - .5) * 1.3, (h1(i + 5) - .5) * .4); scene.add(m); return m; }); const hold = [[-60, 150, -150, 60, -78, -20], [60, 150, 150, 60, 78, -20]]; const a = await actor(stage, 'worker', { a: { eyes: 'dot', brow: 'worried', mouth: 'wavy', pose: 'hips' }, b: { eyes: 'shock', brow: 'worried', mouth: 'shout', arms: hold, sweat: true } }, [0, 0, 1.3], 2.9);
  return run(stage, dur, [{ t: 0, pos: [0, 2.9, 9.2], look: [0, 2.55, 0], fov: 46 }, { t: dur, pos: [0, 2.8, 7.8], look: [0, 2.55, 0], fov: 46 }], t => { const o = t > 1.16; a.set(o ? 'b' : 'a'); a.card.rotation.z = o ? .07 * Math.sin(t * 18) : 0; const k = clamp01((t - 1.33) / .35); for (let i = 18; i < 24; i++) { B[i].position.y = 1.26 - 1.0 * k * k; B[i].position.z = .3 * k - .3; B[i].rotation.x = k * 2; } }, { shake: t => t > 1.63 && t < 1.88 ? .05 : 0 });
}
