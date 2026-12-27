// Aluminium reku meeda poostaaru: the same on a silver aluminium foil.
import { Wd, clamp01, factory, foil, say, show, slotDie } from './ev.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = foil(3.7, 1.35, '#cdd6de', 'ALUMINIUM');
  return show(stage, dur, { set: 'factory', cam: [3.1, 9.8, 9], items: [{ o: F, at: [0, 2.7, .3] }, { o: slotDie(1.4), at: [-1.6, 4.25, .8] }, say('ALUMINIUM FOIL', 0, 6.0, 0.05, '#4a4f57')], f: (t, { I }) => { const u = Wd.ease(clamp01((t - 0.50) / 1.2)); F.userData.coat(u * .97); I[1].g.position.x = -1.7 + 3.0 * u; } });
}
