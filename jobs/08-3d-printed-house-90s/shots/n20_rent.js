// Akkada adde ento mari: Pinni in a space helmet studies the rent board on the Moon.
import { Wd, actor, bubble, cyl, dome, helmet, moon, popIn, run, sign } from './ninety.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  moon(stage, { night: true }); const d = dome(1.7, 10); d.position.set(.7, 0, -1.6); d.userData.grow(1); scene.add(d); const s = sign('TO LET', 2.3, .95, { bg: '#ffb703', fg: '#1c1612', px: 220 }); s.position.set(.8, 3.85, .4); scene.add(s); scene.add(cyl(.07, 3.6, '#8a4a22', .8, 1.8, .3)); const q = bubble('RENT ???', 2.4, .8, { px: 230, bg: '#e01b1b', fg: '#fff' }); q.position.set(.75, 5.1, .5); scene.add(q); const a = await actor(stage, 'pinni', { a: { eyes: 'dot', brow: 'up', mouth: 'flat', pose: 'point', extra: helmet }, b: { eyes: 'shock', brow: 'worried', mouth: 'open', pose: 'shrug', extra: helmet } }, [-1.15, 0, 1.4], 2.6);
  return run(stage, dur, [{ t: 0, pos: [0, 3.2, 10.2], look: [0, 3.0, 0], fov: 46 }, { t: dur, pos: [0, 3.1, 9.3], look: [0, 3.0, 0], fov: 46 }], t => { q.scale.setScalar(popIn(t, 0.41)); a.set(t > 0.41 ? 'b' : 'a'); a.card.position.y = .35 * Math.abs(Math.sin(t * 3.2)); });
}
