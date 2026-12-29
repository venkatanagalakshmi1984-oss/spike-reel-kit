// Lekapote mee pustakam daari tappina bassu laagaa tirugutundi: or your book wanders like a lost bus.
import { Wd, busL, cardQ, loopS, say, show } from './ebook.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => loopS(st), cam: [3.0, 9.9, 8.7], items: [{ o: busL(2.0, 'worry'), at: [-2.6, 1.9, .6], mv: [[0.23, 1.43, [.3, 2.0, .6], 'lin'], [1.43, 2.33, [-.3, 3.3, .6], 'lin'], [2.33, 3.63, [1.0, 4.1, .6], 'lin']], hop: [.05, 12] }, ...[0, 1, 2].map(i => ({ o: cardQ('?', .7, ['#e01b1b', '#2f7fd0', '#8338ec'][i]), at: [[-1.35, 1.35, -1.2][i], [4.6, 2.8, 2.9][i], .9], pop: 1.53 + i * .3, sway: [.25, 6] })), say('OTHERWISE...', 0, 5.9, 0.11, '#2f7fd0', { hide: 1.43 }), say('LIKE A LOST BUS!', 0, 5.9, 1.47, '#e01b1b')] });
}
