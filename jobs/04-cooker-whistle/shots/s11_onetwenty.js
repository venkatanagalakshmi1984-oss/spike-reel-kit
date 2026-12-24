// Neellu noota iravai degreela daaka vedekkutaayi: the thermometer passes 100 and reaches 120.
import { BASE, Wd, bubble, clamp01, cooker, dots, h1, kitchen, liquid, popIn, run, stove, thermo } from './kitchen.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage, { shelf: false }); const fl = stove(scene, -.5); const c = cooker({ cut: true }); c.position.set(-.5, BASE, 0); c.scale.setScalar(.92); scene.add(c); const w = liquid(.53, .4, '#ff9a5a'); w.position.set(-.5, BASE + .06, 0); scene.add(w); const f = dots(scene, 50, { r: .03, color: '#fff3e0', glow: .6 }); const th = thermo(2.9); th.position.set(.92, 2.95, .55); scene.add(th); const b = bubble('120°', 1.35, .66, { px: 330, bg: '#ffbe0b', fg: '#d41515' }); b.position.set(-.5, 3.55, .5); scene.add(b);
  return run(stage, dur, [{ t: 0, pos: [.15, 2.7, 6.7], look: [.15, 2.45, 0], fov: 46 }, { t: dur, pos: [.15, 2.65, 6.2], look: [.15, 2.45, 0], fov: 46 }], t => { fl(t, 1.3); th.userData.set(92 + 28 * Wd.ease(clamp01((t - .15) / (1.22 - .15)))); for (let i = 0; i < 50; i++) { const u = (h1(i) + t * 1.9) % 1; f.put(i, -.5 + (h1(i + 20) - .5) * .92, BASE + .08 + u * .36, .03, .5 + u); } b.scale.setScalar(popIn(t, 1.02) * (1 + .03 * Math.sin(t * 14))); }, { shake: () => .008 });
}
