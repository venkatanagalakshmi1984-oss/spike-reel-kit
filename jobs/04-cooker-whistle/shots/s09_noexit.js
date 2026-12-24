// Aaviriki daari ledu: inside the cooker, steam drops hit the lid. No exit.
import { BASE, Wd, bubble, buddy, cooker, kitchen, liquid, popIn, run, stove } from './kitchen.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage, { shelf: false }); const fl = stove(scene); const c = cooker({ cut: true }); c.position.set(0, BASE, 0); scene.add(c); const w = liquid(.58, .3); w.position.set(0, BASE + .06, 0); scene.add(w); const D = Array.from({ length: 6 }, (_, i) => { const b = buddy('drop', 'worry', .32); scene.add(b); return b; }); const s = bubble('NO EXIT', 1.7, .55, { px: 215, bg: '#e01b1b', fg: '#fff' }); s.position.set(0, 3.2, .4); scene.add(s);
  return run(stage, dur, [{ t: 0, pos: [.1, 2.35, 4.9], look: [.08, 2.1, 0], fov: 46 }, { t: dur, pos: [.05, 2.3, 4.4], look: [.05, 2.1, 0], fov: 46 }], t => { fl(t, 1); D.forEach((b, i) => { const u = Math.abs(Math.sin(t * 6.5 + i * 1.3)); b.position.set((i - 2.5) * .19, BASE + .42 + u * .3, .08 + i * .01); }); s.scale.setScalar(popIn(t, 0.66)); }, { shake: () => .01 });
}
