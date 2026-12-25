// Ani factory ki teesukellindi: the tyre rolls away to the factory and pulls him along.
import { REACH, Wd, road, say, show, steam, tower, tyreGuy } from './tyre.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const f = tower(4.4, '#b7c4cf', 3.4); const s = steam(scene, 26, '#e8edf0', .7);
  return show(stage, dur, { set: ['road', false], cam: [3.0, 10.4, 9.6], who: [['mama', -2.3, 2.5, 'shock worried shout REACH', { mv: [[0, dur, .1]], bob: .25, f: 14, tilt: -.3 }]], items: [{ o: f, at: [1.2, 0, -2.6] }, { o: tyreGuy(1.9, 'new', 'happy'), at: [-1.0, 1.0, 1.4], mv: [[0, dur, [1.5, 1.0, 1.4], 'lin']], spin: -7 }, say('TYRE FACTORY', .4, 5.6, 0.30, '#2f7fd0', { z: 0 })], f: t => s(t, .9, 1.9, 4.6, -2.4, 2, .4) });
}
