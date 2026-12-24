// Pappu, padi nimishaallo surrender: the dal gives up and waves white flags.
import { BASE, Wd, bubble, buddy, cooker, kitchen, liquid, popIn, run, stove } from './kitchen.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage, { shelf: false }); const fl = stove(scene); const c = cooker({ cut: true }); c.position.set(0, BASE, 0); scene.add(c); const w = liquid(.58, .3, '#f0a63c'); w.position.set(0, BASE + .06, 0); scene.add(w); const mk = m => Array.from({ length: 5 }, (_, i) => { const b = buddy('dal', m ? 'tired' : 'worry', .36, m); b.position.set((i - 2) * .22, BASE + .4 + (i % 2) * .2, .08 + i * .012); scene.add(b); return b; }); const A = mk(false), B = mk(true); const b = bubble('10 MIN', 1.4, .51, { px: 230, bg: '#eaffdf' }); b.position.set(0, 3.2, .4); scene.add(b);
  return run(stage, dur, [{ t: 0, pos: [.1, 2.4, 5.0], look: [.08, 2.1, 0], fov: 46 }, { t: dur, pos: [.05, 2.25, 4.4], look: [.04, 2.05, 0], fov: 46 }], t => { fl(t, 1.1); const s = t > 1.93; A.forEach((x, i) => { x.visible = !s; x.position.x = (i - 2) * .22 + .02 * Math.sin(t * 30 + i); }); B.forEach((x, i) => { x.visible = s; x.rotation.z = Math.sin(t * 9 + i) * .14; }); b.scale.setScalar(popIn(t, 1.01)); });
}
