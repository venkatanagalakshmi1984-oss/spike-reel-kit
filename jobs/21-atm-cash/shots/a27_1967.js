// Aayana machine pantommidi vandala aravai edulo London lo pettaaru: his machine opened in London in 1967.
import { REACH, Wd, atmP, clamp01, counter, flat, say, show } from './cash.js';
export async function build({ dur = 4.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.3, 1.0, '#14181c', '#ffd23c');
  return show(stage, dur, { set: ['flat', '#dbe6f5', '#7f9ac2'], cam: [3.0, 9.8, 8.8], who: [['boss', -1.1, 2.9, 'happy up grin REACH', { z: 1.2 }]], items: [{ o: atmP(1.6, 'NEW!', 'happy'), at: [.95, 2.55, .5] }, { o: C, at: [0, 4.62, .8] }, say('HIS MACHINE', 0, 5.95, 0.07, '#2f7fd0', { hide: 3.02 }), say('LONDON', 0, 5.95, 3.05, '#e01b1b')], f: t => C.userData.set(String(1940 + Math.round(27 * clamp01((t - 0.87) / 1.6)))), shake: [2.57] });
}
