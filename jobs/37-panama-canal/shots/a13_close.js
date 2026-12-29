// Venaka talupulu moosestaaru, dhad: the gates behind are closed, bang.
import { Wd, boom, clamp01, lockG, ring, say, show, skyS } from './canal.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = lockG({ mood: 'worry' });
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.5, 8.3], items: [{ o: G, at: [0, 2.0, .3] }, { o: ring(1.4, '#e01b1b'), at: [-1.2, 3.1, .9], pop: 0.43, hide: 1.38, pulse: [.08, 9] }, { o: boom('DHAD!', 1.6), at: [-.9, 4.25, 1.0], pop: 1.42 }, say('GATES CLOSE BEHIND', 0, 5.75, 0.36, '#e01b1b')], f: t => G.userData.set(0, 1 - clamp01((t - 0.73) / .65), 0, 0, t), shake: [1.43] });
}
