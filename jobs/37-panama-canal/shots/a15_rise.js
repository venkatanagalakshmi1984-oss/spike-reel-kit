// Totti ninde koddee oda paiki lestundi: as the tub fills, the ship rises.
import { Wd, arrow2, clamp01, lockG, say, show, skyS } from './canal.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = lockG({ mood: 'happy' });
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.3], items: [{ o: G, at: [0, 2.0, .3] }, { o: arrow2(1.0, '#1f9d4d'), at: [-1.25, 4.75, 1.0], rot: Math.PI / 2, pop: 1.40, bob: [.14, 8] }, say('THE TUB FILLS...', 0, 5.75, 0.20, '#2f7fd0', { hide: 1.45 }), say('THE SHIP GOES UP!', 0, 5.75, 1.52, '#1f9d4d')], f: t => G.userData.set(.3 + .7 * clamp01((t - 0.10) / 2.2), 0, 0, 0, t) });
}
