// Konni machinelu gaalito peelchi teestaayi juice laagaa: some machines suck the note up like juice.
import { Wd, flat, juiceP, noteS, say, show, suckP } from './cash.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0c2', '#ff9a5c'], cam: [3.0, 9.8, 8.7], items: [{ o: suckP(1.5, 'happy'), at: [-.85, 4.3, .7], mv: [[0.27, 0.97, [-.85, 3.75, .7]], [1.27, 1.97, [-.85, 4.25, .7]]] }, { o: noteS(1.5), at: [-.85, 2.72, .6], mv: [[1.27, 1.97, [-.85, 3.22, .6]]] }, { o: juiceP(1.5), at: [1.05, 3.3, .8], pop: 2.61, sway: [.08, 9] }, say('AIR PULLS IT UP', 0, 5.75, 1.13, '#2f7fd0', { hide: 2.57 }), say('LIKE JUICE!', 0, 5.75, 2.61, '#e01b1b')] });
}
