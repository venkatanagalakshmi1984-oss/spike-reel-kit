// Velugu cheekati velugu cheekati: light and dark, again and again.
import { Wd, flat, pic, say, sensor, show } from './barcode.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const W = [[0.03, '#fff3b0', 'LIGHT', '#ffd23c'], [0.68, '#14161f', 'DARK', '#4a4f57'], [1.33, '#fff3b0', 'LIGHT', '#ffd23c'], [1.81, '#14161f', 'DARK', '#4a4f57'], [9e3]];
  return show(stage, dur, { set: ['flat', '#e8edf2', '#a9b6c4', false], cam: [3.0, 9.4, 8.7], items: [...[0, 1, 2, 3].flatMap(i => [{ o: pic(700, 1200, 9, g => { g.fillStyle = W[i][1]; g.fillRect(0, 0, 700, 1200); }), at: [0, 3, -2], pop: W[i][0] - 9, hide: W[i + 1][0] }, say(W[i][2], 0, 5.6, W[i][0], W[i][3], { hide: W[i + 1][0] })]), { o: sensor(2.4, 'happy'), at: [0, 3.1, .5], mood: [[0, 'happy'], [0.68, 'worry'], [1.33, 'happy'], [1.81, 'worry']] }], f: (t, { I }) => { [0, 1, 2, 3].forEach(i => { I[i * 2].g.visible = t >= W[i][0] - .05 && t < W[i + 1][0] - .05; }); } });
}
