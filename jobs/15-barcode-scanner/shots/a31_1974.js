// Tarvaata pantommidi vandala debbai naalugulo: the year counter stops at 1974.
import { Wd, clamp01, counter, flat, say, show } from './barcode.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.9, 1.35, '#14181c', '#ffd23c');
  return show(stage, dur, { set: ['flat', '#ffd98a', '#e0703a'], cam: [3.0, 9.6, 8.8], who: [['tata', 0, 2.95, 'happy up - wave', { z: 1.2 }]], items: [{ o: C, at: [0, 4.25, .5] }, say('YEARS LATER', 0, 5.75, 0.23, '#2f7fd0', { hide: 1.98 }), say('YEAR 1974', 0, 5.75, 2.03, '#e01b1b')], f: t => C.userData.set(String(1949 + Math.round(25 * clamp01((t - 0.33) / 1.6)))), shake: [2.03] });
}
