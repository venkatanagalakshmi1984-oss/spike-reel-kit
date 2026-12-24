// Pattu undadu, jaaripotundi: the marble pile slides apart and rolls away.
import { Wd, desert, grain, h1, run } from './sea.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  desert(stage); const G = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { const a = grain('round', 'happy', .78), b = grain('round', 'worry', .78); scene.add(a, b); G.push([a, b, (i - (3 - r) / 2) * .78, 1.35 + r * .68]); }
  return run(stage, dur, [{ t: 0, pos: [0, 2.7, 7.2], look: [0, 2.05, 0], fov: 46 }, { t: dur, pos: [0, 2.5, 6.9], look: [0, 1.95, 0], fov: 46 }], t => { const k = Math.max(0, t - 0.97); G.forEach(([a, b, x, y], i) => { a.visible = !k; b.visible = !!k; const d = (x || (i % 2 ? .2 : -.2)) > 0 ? 1 : -1; const v = .9 + h1(i) * 1.9; const Y = Math.max(1.0 + (i % 3) * .1, y - 5 * k * k); for (const g of [a, b]) { g.position.set(x + d * v * k * (y > 1.4 ? 1.1 : .7) + (k ? 0 : .015 * Math.sin(t * 30 + i)), Y + (k ? Math.abs(Math.sin(k * 9 + i)) * .2 * Math.exp(-k) : 0), i * .02); g.rotation.z = -d * k * 6; } }); }, { shake: t => t > 1.02 && t < 1.37 ? .03 : 0 });
}
