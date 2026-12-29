// Rendu mahaa samudraalani kalipe addadaari: a shortcut that joins two great oceans.
import { Wd, card2, mapS, say, shipS, show } from './canal.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mapS(st, 1), cam: [3.0, 9.6, 8.4], items: [{ o: card2('PACIFIC', 1.5, '#fff', '#2f7fd0', 200), at: [-1.0, 2.2, .7], pop: 0.30 }, { o: card2('ATLANTIC', 1.5, '#fff', '#2f7fd0', 200), at: [.75, 4.55, .7], pop: 0.50 }, { o: shipS(.95, 'happy'), at: [-.75, 2.85, .9], mv: [[1.30, 2.40, [.5, 4.0, .9]]] }, say('TWO BIG OCEANS', 0, 5.75, 0.20, '#2f7fd0', { hide: 1.70 }), say('A SHORTCUT!', 0, 5.75, 1.79, '#e01b1b')] });
}
