// Appude oka pedda printer vachchindi: a giant printer with a smiling face rolls in like a movie hero.
import { Wd, actor, clamp01, gantry, h1, puffs, run, yard } from './printer.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const g = gantry(4.2, 5); scene.add(g); const pf = puffs(scene, 18, '#e9dcc0', .9); const a = await actor(stage, 'babai', { a: { eyes: 'wide', brow: 'up', mouth: 'open' }, b: { eyes: 'shock', brow: 'up', mouth: 'open', pose: 'shrug' } }, [0, 0, 3.4], 2.6);
  return run(stage, dur, [{ t: 0, pos: [0, 2.6, 13.4], look: [0, 3.0, 0], fov: 46 }, { t: dur, pos: [0, 2.2, 11.6], look: [0, 3.0, 0], fov: 46 }], t => { const u = Wd.ease(clamp01((t - 0.18) / .85)); g.position.z = -9 + 9 * u; g.userData.head(Math.sin(t * 5) * .5, 3 + .12 * Math.sin(t * 12)); g.userData.mood(t > 1.09 ? 'happy' : 'calm'); a.set(t > 0.83 ? 'b' : 'a'); a.bob(t, .05, 10); pf.forEach((s, i) => { const k = (h1(i) + t * 1.5) % 1; s.position.set((i % 2 ? 1 : -1) * (2.1 + k * .7), .2 + k * .8, g.position.z + .6); s.material.opacity = u < 1 ? (1 - k) * .8 : 0; }); }, { shake: t => t < 1.03 ? .04 : 0 });
}
