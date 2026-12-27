// Vankara aksharaalu, design platelu pedite: a plate with dancing letters and a pink stylish plate.
import { Wd, fancy, flat, say, show, wonky } from './plate.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e9d9ff', '#9a6ad0'], cam: [3.0, 9.8, 8.9], items: [{ o: wonky(3.4), at: [0, 4.2, .4], pop: 0.15, sway: [.06, 8] }, { o: fancy(3.4), at: [0, 2.6, .5], pop: 1.27, sway: [.06, 9] }, say('FANCY PLATES', 0, 5.75, 1.32, '#e01b1b')] });
}
