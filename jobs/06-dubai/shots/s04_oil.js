// Okaroju oil dorikindi: a rig in the sea shakes, then black oil shoots into the sky.
import { Wd, actor, clamp01, fountain, rig, run, sea } from './dubai.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const r = rig(); scene.add(r); const ft = fountain(scene, 520, '#17130f', .11, 0); const a = await actor(stage, 'engineer', { a: { eyes: 'dot', brow: 'worried', mouth: 'wavy' }, b: { eyes: 'shock', brow: 'up', mouth: 'shout', arms: [[-60, 150, -130, 100, -140, 0], [60, 150, 130, 100, 140, 0]] } }, [.95, 1.65, .9], 1.7);
  return run(stage, dur, [{ t: 0, pos: [0, 3.6, 11], look: [0, 3.0, 0], fov: 46 }, { t: dur, pos: [0, 3.4, 12.6], look: [0, 3.6, 0], fov: 46 }], t => { wv(t); const g = t > 0.93; r.position.x = t > 0.43 ? .03 * Math.sin(t * 60) : 0; ft(t, g ? 1 : 0, [0, 4.1, 0], 2.8 * clamp01((t - 0.93) / .3), 2.6); a.set(g ? 'b' : 'a'); a.bob(t, g ? .12 : 0, 12); }, { shake: t => t > 0.53 ? (t > 0.93 ? .05 : .02) : 0 });
}
