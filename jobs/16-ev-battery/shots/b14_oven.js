// Tarvaata oven lo aarabedataaru: the coated foil dries in a long oven.
import { Wd, factory, oven, say, show, steam } from './ev.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const o = oven(3.9); const s = steam(scene, 30, '#ffffff', .5);
  return show(stage, dur, { set: 'factory', cam: [3.1, 10, 9], items: [{ o, at: [0, 3.2, .2] }, say('DRYING OVEN', 0, 5.9, 0.70, '#e01b1b')], f: t => { o.userData.run(t); s(t, .8, 0, 4.6, 0, 1.3, 1.5); } });
}
