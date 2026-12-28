// Vedekkina tyre ki manchi snehitudu: a good friend for a hot tyre.
import { Wd, flat, gasP, heart, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.4], items: [{ o: tyreGuy(1.9, 'red', 'happy'), at: [-.9, 2.8, .5], hop: [.06, 9] }, { o: gasP('N2', '#2f7fd0', 1.8, 'happy'), at: [.95, 2.9, .6], hop: [.06, 8] }, { o: heart(.9), at: [0, 4.4, .9], pop: 1.29, pulse: [.1, 9] }, say('A HOT TYRE\'S FRIEND', 0, 5.7, 0.67, '#e01b1b')] });
}
