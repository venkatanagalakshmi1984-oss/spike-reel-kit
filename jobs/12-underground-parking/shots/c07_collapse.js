// Oorike goyyi tavvite chuttoo matti jaaripotundi: a man digs a plain hole and the walls of soil slide in.
import { Wd, clamp01, flat, flow, ground, pit, say, show } from './park.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(2.4); scene.add(p); const A = flow(scene, 80, '#87522b', .17, 0), B = flow(scene, 80, '#744523', .17, 0);
  return show(stage, dur, { set: 'none', cam: [3.4, 10.2, 9.4], who: [['worker', 0, 1.7, [[0, 'dot flat flat hips'], [1.33, 'shock worried shout UP +sweat']], { y: 1.95, z: -.6, jit: 0 }]], items: [say('SOIL SLIDES IN!', 0, 6.2, 1.89, '#e01b1b')], shake: [[1.33, .06], [1.93, .07]], f: t => { p.userData.set(.3 + 2.2 * clamp01((t - 0) / 1.1)); const k = t > 1.23 ? 1 : 0; A(t, k, [-1.35, 4.5, -.5], [-.5, 2.1, -.4], .1, .7, 1.1); B(t, k, [1.35, 4.5, -.5], [.5, 2.1, -.4], .1, .7, 1.1); } });
}
