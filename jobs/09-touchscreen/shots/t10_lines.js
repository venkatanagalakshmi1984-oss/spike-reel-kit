// Kantiki kanipinchani sannani geetalu: Pinni squints with huge eyes; the lines are so thin that nobody sees them.
import { REACH, Wd, actor, bubble, eyes, grid, inside, lens, popIn, run, zoomIn } from './touch.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const gr = grid(5, 6, 3.6, 3.6); gr.position.set(0, 4.3, -.8); scene.add(gr); const b = bubble('INVISIBLE!', 3.0, .85, { px: 165 }); b.position.set(0, 6.1, .5); scene.add(b); const ln = lens(1.5); scene.add(ln); const a = await actor(stage, 'pinni', { a: { eyes: 'half', brow: 'angry', mouth: 'flat', pose: 'hips' }, b: { eyes: 'wide', brow: 'worried', mouth: 'wavy', arms: REACH } }, [-.55, 0, 1.2], 3.0);
  return run(stage, dur, zoomIn(dur, 3.05, 10, 9.0), t => { const v = Math.sin(t * 6) * .5 + .5; gr.children.forEach(m => { m.material.transparent = true; m.material.opacity = .12 + .3 * v; }); b.scale.setScalar(popIn(t, 0.48)); ln.position.set(.85 + .2 * Math.sin(t * 4), 2.75 + .1 * Math.cos(t * 5), 1.6); a.set(t > 1.00 ? 'b' : 'a'); a.bob(t, .04); });
}
