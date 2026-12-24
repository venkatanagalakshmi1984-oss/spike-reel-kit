// Printer ki annee easy: the printer dances with a proud smile.
import { Wd, bubble, dots, gantry, h1, popIn, run, yard } from './ninety.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const g = gantry(4.6, 6); scene.add(g); const b = bubble('EASY!', 2.4, .9, { px: 330, bg: '#1f9d4d', fg: '#fff' }); b.position.set(0, 2.75, 1); scene.add(b); const F = dots(scene, 50, { r: .07, color: '#ffd23c', glow: .4 });
  return run(stage, dur, [{ t: 0, pos: [0, 3.6, 10.8], look: [0, 3.3, 0], fov: 46 }, { t: dur, pos: [0, 3.5, 9.8], look: [0, 3.3, 0], fov: 46 }], t => { g.userData.head(Math.sin(t * 9) * 1.1, 3.6 + .3 * Math.abs(Math.sin(t * 9))); g.userData.mood(Math.sin(t * 9) > 0 ? 'happy' : 'relief'); b.scale.setScalar(popIn(t, 1.16)); for (let i = 0; i < 50; i++) { const u = (h1(i) + t * .9) % 1; F.put(i, (h1(i + 30) - .5) * 5, 6.4 - u * 6, 1.2, t > 1.16 ? 1 : .0001); } });
}
