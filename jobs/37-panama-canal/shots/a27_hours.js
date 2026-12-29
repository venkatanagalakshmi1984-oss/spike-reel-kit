// Mottam sumaaru enimidi nunchi padi gantalu: about eight to ten hours in total.
import { Wd, clamp01, clock3, flat, say, show } from './canal.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = clock3(2.5);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.4], items: [{ o: K, at: [0, 3.2, .5], sway: [.05, 6] }, say('IN TOTAL, ABOUT', 0, 5.75, 0.20, '#2f7fd0', { hide: 1.20 }), say('8 TO 10 HOURS', 0, 5.75, 1.28, '#e01b1b')], f: t => K.userData.turn(clamp01((t - 0.20) / 1.9) * 9 * Math.PI * 2) });
}
