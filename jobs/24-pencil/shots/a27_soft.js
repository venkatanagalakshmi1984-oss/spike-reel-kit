// Graphite ekkuva unte mettagaa nallagaa: more graphite makes a soft, dark line.
import { Wd, clayP, flat, graphP, pic, rr, say, show, strokeP } from './pencil.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.8, 8.7], items: [{ o: clayP(.95, 'calm'), at: [-1.05, 4.05, .4] }, { o: graphP(1.7, 'happy'), at: [.85, 4.25, .4], pop: 0.10 }, { o: pic(1000, 460, 3.4, g => rr(g, 20, 20, 960, 420, 30, '#fffdf3', '#1c1612', 24)), at: [0, 2.45, .5] }, { o: strokeP(2.8, 52, '#23262b'), at: [0, 2.45, .7], pop: 1.21 }, say('MORE GRAPHITE', 0, 5.75, 0.15, '#4a4f57', { hide: 1.18 }), say('SOFT AND DARK', 0, 5.75, 1.21, '#1c1612')] });
}
