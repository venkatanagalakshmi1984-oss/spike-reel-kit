// Repu chandrudi meeda koodaa ilaage illu print cheyaalani NASA plan: a printer builds a dome on the Moon.
import { Wd, actor, bubble, clamp01, dome, gantry, helmet, moon, popIn, run } from './ninety.js';
export async function build({ dur = 4.2333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  moon(stage, { night: true }); const d = dome(1.55, 10); scene.add(d); const g = gantry(4.4, 4.9); scene.add(g); const a = await actor(stage, 'guy', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'wave', extra: helmet, shirt: '#f4f1ea' } }, [-1.35, 0, 2.6], 2.0); const b = bubble('MOON', 1.9, .75, { px: 330, bg: '#ffffff' }); b.position.set(.9, 5.95, .5); scene.add(b);
  return run(stage, dur, [{ t: 0, pos: [-.6, 3.4, 12], look: [0, 3.2, 0], fov: 46 }, { t: dur, pos: [.5, 3.3, 11], look: [0, 3.1, 0], fov: 46 }], t => { const k = clamp01((t - .1) / (dur - .6)); d.userData.grow(k); g.userData.head(Math.sin(t * 7) * 1.3 * (1 - k * .8), d.userData.top(k) + .15); a.card.position.y = .55 * Math.abs(Math.sin(t * 2.6)); b.scale.setScalar(popIn(t, 0.51)); });
}
