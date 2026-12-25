// Tyre ki koodaa kopam vachindi: the tyre turns red and steams.
import { Wd, flat, limbsOn, say, show, steam, tyreGuy } from './tyre.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 30, '#ffffff', .5);
  return show(stage, dur, { set: ['flat', '#ffd23c', '#ff6b3d'], cam: [3.2, 9.6, 8.4], items: [{ o: limbsOn(tyreGuy(3.0, 'new', 'worry'), 3.0, 'hips'), at: [0, 3.4, .5], hide: 0.71 }, { o: limbsOn(tyreGuy(3.0, 'red', 'angry'), 3.0, 'hips'), at: [0, 3.4, .5], pop: 0.71, jit: .04 }, say('GRRR!', 0, 5.9, 0.83, '#e01b1b')], shake: [[0.73, .05]], f: t => { s(t, t > 0.73 ? 1 : 0, t % .4 < .2 ? -1.5 : 1.5, 4.4, 1, 1.4, .25); } });
}
