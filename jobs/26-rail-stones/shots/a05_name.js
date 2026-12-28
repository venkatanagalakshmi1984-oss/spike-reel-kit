// Veetiki oka peru koodaa undi ballast: they even have a name, ballast.
import { Wd, flat, nameT, say, show, stoneG } from './rail.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.5], items: [{ o: stoneG(2.6, 'happy', 3), at: [0, 3.95, .5], hop: [.08, 9] }, { o: nameT('BALLAST', 2.5), at: [0, 2.45, .9], pop: 1.65, rot: -.05 }, say('THEY HAVE A NAME', 0, 5.7, 0.13, '#8338ec')], shake: [1.68] });
}
