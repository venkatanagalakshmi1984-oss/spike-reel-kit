// Aameni kaapaadaboyi Holmes dhadel: going to save her, Holmes falls flat.
import { HOLD, Wd, boom, clamp01, london, say, show, starP } from './holmes.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.8, 9.8, 8.8], who: [['irene', 1.15, 3.0, [[0, 'wide worried open'], [2.27, 'shock worried open HOLD']], { z: .6 }], ['father', -1.2, 3.1, [[0, 'wide angry shout PUSH'], [2.07, 'shock worried shout OPEN']], { z: 1.3, mv: [[0.77, 2.07, -.1]], bob: .12, f: 13 }]], items: [{ o: boom('DHADEL!', 2.2), at: [-.35, 3.6, 1.6], pop: 2.25 }, ...[0, 1, 2].map(i => ({ o: starP(.42), at: [-1.2 + i * .85, 4.75 + (i % 2) * .22, 1.6], pop: 2.32 + i * .07, spin: 3 })), say('I WILL SAVE HER!', 0, 5.65, 0.57, '#2f7fd0', { hide: 2.23 })], f: (t, { A }) => { A[1].a.tilt = .001 + 1.45 * Math.pow(clamp01((t - 2.05) / .24), 2); if (t > 2.05) A[1].a.card.position.x = -.1 + 1.55 * clamp01((t - 2.05) / .24); }, shake: [[2.27, .16]] });
}
