// Cheera, chunni, shoe lesulu, jaagratta: saree, dupatta, shoe laces, be careful.
import { Wd, dupP, flat, sariP, say, shoeS, show } from './esc.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.4, 8.2], items: [{ o: sariP(1.25), at: [-.95, 4.1, .5], pop: 0.09, sway: [.06, 6] }, { o: dupP(1.25), at: [.95, 4.1, .5], pop: 0.79, sway: [.06, 6] }, { o: shoeS(1.6, '#2f7fd0', true), at: [0, 2.8, .8], pop: 1.47 }, say('SAREE', 0, 5.65, 0.09, '#8338ec', { hide: 0.77 }), say('DUPATTA', 0, 5.65, 0.81, '#8338ec', { hide: 1.43 }), say('SHOE LACES', 0, 5.65, 1.47, '#2f7fd0', { hide: 2.11 }), say('BE CAREFUL!', 0, 5.65, 2.15, '#e01b1b')], shake: [2.27] });
}
