// Nalla geetalu maatram velugu ni mingestaayi: the black bar swallows the light balls.
import { Wd, arcade, barGuy, flat, say, show } from './barcode.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffb0a0', '#a8324a'], cam: [3.0, 9.4, 8.7], items: [{ o: barGuy(true, 1.9, 4.3, 'shout'), at: [.75, 2.75, .4], pulse: [.03, 14] }, ...[0, 1, 2, 3].map(i => ({ o: arcade(.6), at: [-2.6, 3.2 + (i % 2) * .5, 1.1], mv: [[0.37 + i * .4, 1.02 + i * .4, [.75, 3.35, 1.1], 'in']], hide: 1.04 + i * .4 })), say('GULP!', 0, 5.7, 1.47, '#e01b1b')], shake: [1.47, 1.87] });
}
