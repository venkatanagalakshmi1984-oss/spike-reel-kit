// Tavvedi evaru, oka pedda inupa vaanapaamu: who digs, a big iron earthworm.
import { WHO, Wd, earthS, say, show, wormP } from './metro.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.6, 8.5], items: [{ o: wormP(3.6, 'smug', '#aab6c1', { iron: 1 }), at: [-4.2, 2.9, .5], mv: [[1.53, 2.43, [0, 2.9, .5], 'out']], hop: [.06, 7] }, say('WHO IS DIGGING?', 0, 5.7, 0.33, '#2f7fd0', { hide: 1.63 }), say('AN IRON EARTHWORM!', 0, 5.7, 2.15, '#e01b1b')], shake: [2.48] });
}
