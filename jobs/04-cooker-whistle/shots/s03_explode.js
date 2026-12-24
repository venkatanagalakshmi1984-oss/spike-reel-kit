// pelipokunda undadaaniki: the cooker swells red like a balloon, then the weight lifts and it deflates in relief.
import { BASE, THREE, Wd, actor, clamp01, cooker, jet, kitchen, run, stove } from './kitchen.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage); const fl = stove(scene); const c = cooker({ face: 'worry' }); c.position.set(0, BASE, 0); scene.add(c); const j = jet(scene, 44, .6); const red = new THREE.Color('#ff4a2e'), st = new THREE.Color('#cfd6dc');
  const a = await actor(stage, 'lady', { a: { eyes: 'shock', brow: 'worried', mouth: 'shout', pose: 'shrug', sweat: true }, b: { eyes: 'happy', brow: 'up', mouth: 'smile' } }, [-1.3, 0, 1.0], 2.2);
  return run(stage, dur, [{ t: 0, pos: [-.32, 2.5, 7.6], look: [-.32, 2.05, 0], fov: 46 }, { t: dur, pos: [-.32, 2.4, 7.3], look: [-.32, 2.1, 0], fov: 46 }], t => { fl(t, 1.2); const up = clamp01((t - .05) / .85), off = clamp01((t - 0.98) / .35), k = up * (1 - off); const p = 1 + k * (.42 + .04 * Math.sin(t * 45)); c.scale.set(p, 1 + k * .22, p); c.userData.mat.color.lerpColors(st, red, k); c.userData.mood(off > .3 ? 'relief' : 'worry'); c.userData.weight.position.y = .4 + (off > 0 ? .14 + .05 * Math.sin(t * 60) : 0); j(t, off, [0, BASE + 1.45, .05], 2.4); a.set(off > .3 ? 'b' : 'a'); a.bob(t, off > .3 ? .02 : .06, 12); }, { shake: t => t < 1.00 ? .03 : .008 });
}
