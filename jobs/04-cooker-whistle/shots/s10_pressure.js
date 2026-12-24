// Lopala ottidi perugutundi: the drops crowd up, the pressure dial climbs.
import { BASE, Wd, buddy, clamp01, cooker, dial, kitchen, liquid, popIn, run, stove } from './kitchen.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage, { shelf: false }); const fl = stove(scene); const c = cooker({ cut: true }); c.position.set(0, BASE, 0); scene.add(c); const w = liquid(.58, .28); w.position.set(0, BASE + .06, 0); scene.add(w); const D = Array.from({ length: 15 }, (_, i) => { const b = buddy('drop', i % 3 ? 'worry' : 'tired', .3); scene.add(b); return b; }); const g = dial(1.45); g.position.set(0, 3.72, .4); scene.add(g);
  return run(stage, dur, [{ t: 0, pos: [.1, 2.7, 5.6], look: [.08, 2.55, 0], fov: 46 }, { t: dur, pos: [.05, 2.6, 5.5], look: [.05, 2.55, 0], fov: 46 }], t => { fl(t, 1.2); const k = clamp01(t / (dur - .2)); D.forEach((b, i) => { const on = popIn(t, i * .1); b.position.set(((i % 5) - 2) * .22 + .03 * Math.sin(t * 22 + i * 2), BASE + .42 + Math.floor(i / 5) * .17 + .03 * Math.sin(t * 27 + i), .05 + i * .012); b.scale.setScalar(on); }); g.userData.set(.05 + .5 * k + .012 * Math.sin(t * 40)); }, { shake: () => .012 });
}
