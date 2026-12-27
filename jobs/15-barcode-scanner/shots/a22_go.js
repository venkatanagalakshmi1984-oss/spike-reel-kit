// Aa number shop computer ki veltundi: the number runs to the shop computer.
import { Wd, gun, pcP, say, shop, show, tile } from './barcode.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st, false), cam: [2.9, 9.8, 8.9], items: [{ o: gun(1.4, 'happy', 1), at: [-1.3, 4.35, .5] }, { o: pcP(2.0, 'happy'), at: [1.0, 2.95, .5] }, ...['8', '9', '0', '1'].map((s, i) => ({ o: tile(s, .55, ['#ffd23c', '#9ccf7a', '#e88aa8', '#7fb8e6'][i]), at: [-.6, 4.2, 1.0], pop: 0.63 + i * .3, mv: [[0.68 + i * .3, 1.53 + i * .3, [1.0, 3.25, 1.0], 'in']], hide: 1.55 + i * .3 })), say('RUN, NUMBER!', 0, 5.75, 0.93, '#2f7fd0')] });
}
