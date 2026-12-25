// Maa taatayyaki koodaa inni testulu cheyaledu: Taatayya is jealous under a pile of test reports.
import { Wd, flat, paper, room, say, show } from './tyre.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = ['BP', 'SUGAR', 'ECG', 'EYES', 'X-RAY'].map((s, i) => ({ o: paper(s, 1.05, ['#fff', '#fff3c4', '#dff4ff', '#ffe3ef', '#e6ffd9'][i]), at: [[-.1, .7, 1.45, .4, 1.25][i], 8, 1.0 + i * .06], rot: (i - 2) * .12, mv: [[0.87 + i * .22, 1.17 + i * .22, [[-.1, .7, 1.45, .4, 1.25][i], [4.0, 4.3, 3.9, 2.7, 2.5][i], 1.0 + i * .06], 'in']] }));
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9.2], who: [['tata', -1.25, 2.8, [[0, 'half flat - hips'], [1.33, 'wide angry - PUSH']]]], items: [...P, say('ONLY 5 TESTS?', 0, 5.75, 2.09, '#ffd23c')] });
}
