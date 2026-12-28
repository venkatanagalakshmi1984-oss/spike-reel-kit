// Adi mantaki saayam cheyadu: it does not help fire.
import { Wd, fireP, flat, gasP, say, show } from './ptyre.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.5, 8.4], items: [{ o: fireP(1.7, 'sad'), at: [-.95, 2.9, .5], grow: [0.87, 1.47, 1, .7] }, { o: gasP('N2', '#2f7fd0', 1.9, 'smug'), at: [.9, 3.0, .6], hop: [.06, 7] }, say('HELP ME BURN!', 0, 5.7, 0.12, '#ff7a1a', { hide: 0.82 }), say('NO, SORRY!', 0, 5.7, 0.89, '#2f7fd0')] });
}
