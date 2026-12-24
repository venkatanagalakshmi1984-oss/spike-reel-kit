// Chepala padavalu. Anthe!: one wooden boat, one fisherman, one small fish. That is all.
import { Wd, actor, clamp01, dhow, fish, run, sea } from './dubai.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const b = dhow(); b.position.set(-.05, 0, 0); b.scale.setScalar(.8); scene.add(b); const f = fish(.75); scene.add(f); const a = await actor(stage, 'arab', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'point' }, b: { eyes: 'half', brow: 'flat', mouth: 'flat', pose: 'shrug' } }, [-.75, .4, .7], 1.8);
  return run(stage, dur, [{ t: 0, pos: [0, 2.9, 10.6], look: [0, 2.0, 0], fov: 46 }, { t: dur, pos: [0, 2.6, 9.2], look: [0, 1.95, 0], fov: 46 }], t => { wv(t); b.rotation.z = Math.sin(t * 3) * .05; b.position.y = Math.sin(t * 3) * .06; const u = clamp01((t - 0.07) / .7); f.position.set(1.7 - .7 * u, .2 + 5 * u * (1 - u) + 1.5 * u, 1); f.rotation.z = Math.sin(t * 20) * .25; a.set(t > 0.87 ? 'b' : 'a'); a.bob(t, .04); });
}
