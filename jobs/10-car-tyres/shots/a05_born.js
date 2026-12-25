// Nenu elaa puttaano telusaa neeku: the tyre lectures small Maavayya.
import { HOLD, Wd, cloudy, limbsOn, road, show, tyreGuy } from './tyre.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9.2], who: [['mama', -1.35, 2.3, 'wide worried wavy HOLD +sweat']], items: [{ o: limbsOn(tyreGuy(2.5, 'new', 'angry'), 2.5, 'hips'), at: [.75, 3.05, .8], hop: [.1, 8] }, { o: cloudy('BABY ME', 2.3), at: [-.75, 5.2, 1.2], pop: 0.63 }] });
}
