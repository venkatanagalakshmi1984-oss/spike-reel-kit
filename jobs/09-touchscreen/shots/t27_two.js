// Rendu vellu pedite, iddaru dongalu: two masked fingers drop in side by side.
import { Wd, bubble, clamp01, finger, grid, inside, popIn, run, zoomIn } from './touch.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage, true); const gr = grid(6, 6, 3.7, 3.4); gr.position.set(0, 3.2, -.2); scene.add(gr); const F = [-1, 1].map(() => { const f = finger('thief', 1.4); scene.add(f); return f; }); const b = bubble('2 THIEVES!', 3.1, .9, { px: 180, bg: '#ffd23c' }); b.position.set(0, 6.1, 1.5); scene.add(b);
  return run(stage, dur, zoomIn(dur, 3.6, 10, 9.2), t => { F.forEach((f, i) => { const u = clamp01((t - i * .22) / .3); f.position.set((i ? 1 : -1) * .95, 7.5 - 4.9 * u * u, .7); f.rotation.z = (i ? -1 : 1) * .12 + (u >= 1 ? .04 * Math.sin(t * 16 + i) : 0); }); b.scale.setScalar(popIn(t, 1.13)); gr.userData.all(t > 1.13 && Math.floor(t * 9) % 2 ? '#ffd23c' : ''); }, { shake: t => t > .26 && t < .7 ? .05 : 0 });
}
