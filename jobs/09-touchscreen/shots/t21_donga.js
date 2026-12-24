// Donga! Donga!: the guards shout THIEF twice while the caught finger sweats.
import { Wd, bubble, finger, inside, popIn, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage, true); const f = finger('scared', 1.35); scene.add(f); const G = [-1.45, 1.45].map(x => { const s = spark('shout', 1.45, true); scene.add(s); return s; }); const B = [[-.72, 5.8], [.72, 4.95]].map(([x, y], i) => { const b = bubble('THIEF!', 1.9, .72, { px: 270, bg: i ? '#ffffff' : '#ffd23c' }); b.position.set(x, y, 1.6); b.rotation.z = i ? -.1 : .1; scene.add(b); return b; });
  return run(stage, dur, zoomIn(dur, 3.5, 9.8, 9.0), t => { f.position.set(.05 * Math.sin(t * 50), 2.1, .4); G.forEach((s, i) => { s.position.set((i ? 1 : -1) * 1.15, 2.6 + .3 * Math.abs(Math.sin(t * 9 + i)), 1); s.rotation.z = (i ? 1 : -1) * .1 * Math.sin(t * 12); }); B[0].scale.setScalar(popIn(t, 0.12)); B[1].scale.setScalar(popIn(t, 1.22)); }, { shake: t => (t > 0.12 && t < 0.40) || (t > 1.22 && t < 1.50) ? .06 : 0 });
}
