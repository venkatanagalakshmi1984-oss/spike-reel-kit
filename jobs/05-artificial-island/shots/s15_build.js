// Ippudu building kadadaamaa: Guy drops a shiny tower on the sand.
import { Wd, actor, clamp01, isle, puffs, rock, run, sea, tower } from './sea.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const I = isle(3.6, 1.0, { palms: 0 }); scene.add(I); for (let i = 0; i < 24; i++) { const m = rock(.5, i); const q = i / 24 * 6.283; m.position.set(Math.cos(q) * 4.0, .1, Math.sin(q) * 3.6); scene.add(m); } const T1 = tower(3.6, '#f4a261', 1.6, 'calm'); T1.position.set(.7, 1, 0); scene.add(T1); const pf = puffs(scene, 14, '#f0d9a0', .9); const a = await actor(stage, 'guy', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'point' } }, [-.95, .95, 1.2], 2.0);
  return run(stage, dur, [{ t: 0, pos: [0, 3.6, 12], look: [0, 2.8, 0], fov: 46 }, { t: dur, pos: [0, 3.3, 10.8], look: [0, 2.75, 0], fov: 46 }], t => { wv(t); const u = clamp01((t - 0.93) / .3); T1.position.y = .98 + 8 * (1 - u * u); T1.visible = u > 0; a.bob(t, .06, 9); pf.forEach((s, i) => { const k = clamp01((t - 1.23) / .5); s.position.set(.7 + Math.cos(i) * (1 + k), 1.1 + k * .6, 1 + Math.sin(i) * .4); s.material.opacity = k > 0 ? (1 - k) * .8 : 0; }); }, { shake: t => t > 1.23 && t < 1.43 ? .05 : 0 });
}
