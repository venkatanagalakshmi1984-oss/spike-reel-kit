// Paina swimming pool, restaurant, vela mandi janam: things pile up on the deck.
import { Wd, flat, liner, pan2, pool, say, show } from './cruise.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cdeeff', '#6db9ec'], cam: [3.3, 10, 9], items: [{ o: liner(4.0, 'worry'), at: [0, 2.0, 0], bob: [.05, 5] }, { o: pool(1.7), at: [-1.15, 7.5, .6], mv: [[0.35, 0.65, [-1.15, 3.3, .6], 'in']] }, { o: pan2(), at: [1.15, 7.5, .7], mv: [[1.20, 1.50, [1.15, 3.4, .7], 'in']] }, say('1000s OF PEOPLE', 0, 6.2, 2.00, '#ffd23c')], who: [['guy', -1.2, 1.2, 'happy up grin wave', { y: 4.0, z: .9, pop: 1.95 }], ['lady', -.4, 1.2, 'happy up open UP', { y: 3.9, z: .9, pop: 2.05 }], ['mama', .4, 1.2, 'happy up grin UP', { y: 3.9, z: .9, pop: 2.15 }], ['pinni', 1.2, 1.2, 'happy up open wave', { y: 4.0, z: .9, pop: 2.25 }]], shake: [0.65, 1.50] });
}
