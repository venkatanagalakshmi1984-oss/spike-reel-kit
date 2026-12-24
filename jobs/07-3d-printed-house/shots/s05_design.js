// Computer lo design petti: the engineer shows the house plan on a big laptop.
import { Wd, actor, box, gantry, laptop, run, yard } from './printer.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); scene.add(box(4.6, .2, 2.6, '#8a4a22', 0, 1.3, 0)); for (const q of [-2, 2]) scene.add(box(.2, 1.3, .2, '#6d3917', q, .65, .9)); const l = laptop(); l.position.set(0, 1.4, -.1); scene.add(l); const a = await actor(stage, 'engineer', { a: { eyes: 'dot', brow: 'smug', mouth: 'smirk', pose: 'point' }, b: { eyes: 'shades', brow: 'none', mouth: 'smile', pose: 'hips' } }, [-1.0, 0, 2.2], 2.3); const g = gantry(5.4, 6); g.position.set(0, 0, -4); g.userData.head(1.0, 4.0); scene.add(g);
  return run(stage, dur, [{ t: 0, pos: [0, 3.3, 10.8], look: [0, 2.7, 0], fov: 46 }, { t: dur, pos: [0, 3.1, 9.6], look: [.05, 2.7, 0], fov: 46 }], t => { a.set(t > 1.43 ? 'b' : 'a'); a.bob(t, .04); g.userData.head(1.0 + Math.sin(t * 6) * .3, 4.0); });
}
