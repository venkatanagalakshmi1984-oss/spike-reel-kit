// Speed ekkuvaite ey ekkadiki anta tondara: too fast, hey, why the hurry.
import { Wd, clamp01, dialS, flat, govW, say, show } from './lift.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = dialS(1.7);
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.6, 8.5], items: [{ o: govW(2.4, 'happy'), at: [-.65, 3.6, .6], mood: [[0, 'happy'], [0.47, 'angry'], [1.17, 'shout']], jit: .015 }, { o: D, at: [1.05, 2.6, .8] }, say('TOO FAST!', 0, 5.7, 0.34, '#1c1612', { hide: 1.77 }), say('WHY THE HURRY?', 0, 5.7, 1.87, '#e01b1b')], shake: [1.23], f: t => D.userData.set(.3 + .65 * clamp01((t - 0.07) / .6) + .03 * Math.sin(t * 30)) });
}
