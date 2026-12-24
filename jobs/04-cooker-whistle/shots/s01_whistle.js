// Cooker whistle vesedi: a cooker on the stove screams, the weight dances, steam shoots up.
import { BASE, Wd, clamp01, cooker, jet, kitchen, run, stove } from './kitchen.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage); const fl = stove(scene); const c = cooker({ face: 'calm' }); c.position.set(0, BASE, 0); scene.add(c); const j = jet(scene, 40, .55);
  return run(stage, dur, [{ t: 0, pos: [.5, 2.5, 5.6], look: [.15, 2.15, 0], fov: 46 }, { t: dur, pos: [.2, 2.4, 4.7], look: [.1, 2.15, 0], fov: 46 }], t => { const k = clamp01((t - 0.30) / .12); fl(t, 1); c.userData.mood(k > .3 ? 'shout' : 'calm'); c.userData.weight.position.y = .4 + k * (.12 + .06 * Math.sin(t * 60)); c.userData.weight.rotation.y = t * 20 * k; c.rotation.z = k * .025 * Math.sin(t * 50); j(t, k, [0, BASE + 1.45, .05], 2.4); }, { shake: t => t > 0.35 ? .02 : 0 });
}
