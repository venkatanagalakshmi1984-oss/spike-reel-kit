// Pora meeda pora, godalu perigipotaayi: the printer races round and the walls climb layer after layer.
import { Wd, actor, clamp01, gantry, layers, run, yard } from './printer.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const w = layers(3.2, 2, 13, .2); scene.add(w); const g = gantry(4.6, 5.6); scene.add(g); const a = await actor(stage, 'babai', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'shrug' } }, [0, 0, 3.6], 2.55);
  return run(stage, dur, [{ t: 0, pos: [-1.2, 3.4, 12.8], look: [0, 2.8, 0], fov: 46 }, { t: dur, pos: [1.0, 3.6, 12], look: [0, 2.9, 0], fov: 46 }], t => { const p = w.userData.grow(.02 + .98 * clamp01(t / (dur - .25))); g.userData.head(p[0], p[1] + .1); a.bob(t, .16, 12); });
}
