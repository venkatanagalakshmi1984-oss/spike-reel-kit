// Aa paste ni paluchati raagi reku meeda: a machine spreads the paste on a copper foil.
import { Wd, clamp01, factory, foil, say, show, slotDie } from './ev.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = foil(3.7, 1.35, '#e08a4a', 'COPPER');
  return show(stage, dur, { set: 'factory', cam: [3.1, 10, 9], items: [{ o: F, at: [0, 2.7, .3] }, { o: slotDie(1.4), at: [-1.6, 4.25, .8] }, say('COPPER FOIL', 0, 6.0, 1.35, '#e07b30')], f: (t, { I }) => { const u = Wd.ease(clamp01((t - 0.20) / 1.8)); F.userData.coat(u * .97); I[1].g.position.x = -1.7 + 3.0 * u; } });
}
