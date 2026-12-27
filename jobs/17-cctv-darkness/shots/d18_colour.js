// Aa velugulo mana rangulu camera ki teleevu: three paint pots turn grey for the camera.
import { Wd, camFront, flat, pot2, say, show } from './cctv.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = ['#e01b1b', '#1f9d4d', '#2f7fd0'];
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.9], items: [...C.map((c, i) => ({ o: pot2(c, 1.15), at: [(i - 1) * 1.25, 2.55, .8], hide: 1.50 + i * .12 })), ...C.map((c, i) => ({ o: pot2(['#8a918e', '#a7aeab', '#767d7a'][i], 1.15), at: [(i - 1) * 1.25, 2.55, .8], pop: 1.50 + i * .12 })), { o: camFront(1.7, 'happy'), at: [0, 4.35, .5], mood: [[0, 'happy'], [1.50, 'worry']] }, say('ALL SAME!', 0, 5.8, 2.00, '#4a4f57')], f: (t, { I }) => I[6].u.on(1) });
}
