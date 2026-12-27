// Challabarichi: the filled mould shivers in the cold.
import { Wd, flake, flat, mould, show } from './choco.js';
export async function build({ dur = 0.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const U = mould(3.2); U.userData.fill(1);
  return show(stage, dur, { set: ['flat', '#cfeeff', '#5aa0dc'], cam: [3.0, 9.4, 8.6], items: [{ o: U, at: [0, 3.1, .4], jit: .02 }, ...[[-1.4, 4.7], [0, 5.0], [1.4, 4.6], [-1.3, 1.9], [1.3, 1.8]].map(([x, y], i) => ({ o: flake(.6), at: [x, y, 1], pop: 0.03 + i * .06, spin: 1 }))] });
}
