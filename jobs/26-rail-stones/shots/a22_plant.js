// Mokkalaki koodaa kashtame idi illaa sikshaa: hard for plants too, is this a home or a punishment.
import { Wd, flat, plantP, say, show, stoneS } from './rail.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.4], items: [{ o: plantP(1.9, 'sad'), at: [0, 3.2, .4], sway: [.05, 4], mood: [[0, 'sad'], [1.53, 'angry']] }, ...Array.from({ length: 12 }, (_, i) => ({ o: stoneS(.75, i), at: [-1.65 + (i % 6) * .66, 1.85 - Math.floor(i / 6) * .5, .6 + (i > 5 ? .1 : 0)] })), say('HARD FOR PLANTS', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.48 }), say('HOME OR PUNISHMENT?', 0, 5.7, 1.55, '#e01b1b')] });
}
