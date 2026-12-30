// Ninnati coffee, repati coffee: yesterday's coffee is tomorrow's coffee.
import { Wd, arrow2, cofP, flat, say, show } from './spc.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: cofP('YESTERDAY', 1.6, 'smug'), at: [-.95, 3.3, .5], pop: 0.06 }, { o: arrow2(.7, '#e01b1b'), at: [0, 4.7, .8], pop: 0.90, bob: [.06, 8] }, { o: cofP('TOMORROW', 1.6, 'worry'), at: [.95, 3.3, .5], pop: 1.06 }, say('SAME COFFEE AGAIN!', 0, 5.65, 0.50, '#8338ec')], shake: [1.40] });
}
