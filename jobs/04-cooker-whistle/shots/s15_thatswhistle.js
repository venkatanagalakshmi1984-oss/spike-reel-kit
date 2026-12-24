// Ade... whistle!: full-blast whistle, notes and steam, Amma plugs her ears.
import { BASE, Wd, actor, bubble, clamp01, cooker, jet, kitchen, popIn, run, stove } from './kitchen.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage); const fl = stove(scene, .35); const c = cooker({ face: 'shout' }); c.position.set(.35, BASE, 0); scene.add(c); const j = jet(scene, 54, .75); const s = bubble('WHEEEE!', 2.5, .8, { px: 210, bg: '#ffbe0b' }); s.position.set(0, 3.95, .7); scene.add(s);
  const a = await actor(stage, 'lady', { a: { eyes: 'happy', brow: 'worried', mouth: 'wavy', arms: [[-60, 150, -150, 100, -108, 0], [60, 150, 150, 100, 108, 0]] } }, [-.98, 0, 1.3], 2.2);
  return run(stage, dur, [{ t: 0, pos: [0, 2.6, 8.2], look: [0, 2.35, 0], fov: 46 }, { t: dur, pos: [0, 2.5, 7.9], look: [0, 2.4, 0], fov: 46 }], t => { fl(t, 1); const k = clamp01((t - 0.30) / .08); c.userData.weight.position.y = .4 + k * (.14 + .06 * Math.sin(t * 60)); j(t, k, [.35, BASE + 1.45, .05], 2.6, .8); s.scale.setScalar(popIn(t, 0.34) * (1 + .05 * Math.sin(t * 40))); s.rotation.z = .06 * Math.sin(t * 25); a.bob(t, .05, 12); }, { shake: t => t > 0.30 ? .03 : 0 });
}
