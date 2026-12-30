// Gattigaa nokki daachina gaalini tankulloki vadulutaaru: air pressed hard and stored is let into the tanks.
import { Wd, airB, arrow2, flat, puffC, say, show } from './sub.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.5, 8.3], items: [{ o: airB(1.55, 'angry'), at: [-.85, 3.7, .5], jit: .02 }, { o: arrow2(1.0, '#e01b1b'), at: [.35, 4.7, .8], pop: 1.85, bob: [.08, 9] }, { o: puffC(1.5, '#ffffff'), at: [1.1, 3.6, .7], pop: 2.17, pulse: [.1, 10] }, say('AIR PRESSED HARD', 0, 5.7, 0.09, '#e01b1b', { hide: 1.81 }), say('GOES INTO THE TANKS', 0, 5.7, 1.85, '#1f9d4d')] });
}
