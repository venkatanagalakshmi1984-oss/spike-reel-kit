// Konni khareedaina chocolatelani debbai rendu gantala varaku: a posh chocolate; the counter climbs to 72 hours.
import { Wd, bar, clamp01, counter, crown, flat, say, show } from './choco.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(3.0, 1.15, '#14181c', '#ffd23c');
  return show(stage, dur, { set: ['flat', '#7a2f8a', '#2a0f3a'], cam: [3.1, 9.8, 8.9], items: [{ o: bar(1.9, 'smug', '#3d1f10'), at: [0, 2.85, .5], hop: [.06, 6] }, { o: crown(1.0), at: [0, 4.15, .8], pop: 0.37 }, { o: C, at: [0, 5.05, .7], pop: 0.97 }, say('SOME: UP TO', 0, 6.1, 1.07, '#8338ec', { w: 2.6 })], f: t => C.userData.set(Math.round(72 * clamp01((t - 0.97) / 1.5)) + ' HRS'), shake: [2.52] });
}
