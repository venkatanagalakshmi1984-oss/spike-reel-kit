// Ee poralanni chutti ledaa perchi: the layers are rolled up, or stacked.
import { Wd, factory, jelly, pic, rr, say, show } from './ev.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.1, 9.8, 9], items: [{ o: jelly(2.2), at: [-.95, 3.2, .4], pop: 0.15, spin: -3 }, say('ROLL', -.95, 5.0, 0.80, '#ffd23c', { w: 1.35 }), ...[0, 1, 2, 3, 4, 5].map(i => ({ o: pic(600, 100, 1.75, g => rr(g, 8, 8, 584, 84, 14, ['#e08a4a', '#fbfdff', '#cdd6de'][i % 3], '#1c1612', 15)), at: [1.05, 7, .4 + i * .03], mv: [[1.30 + i * .1, 1.50 + i * .1, [1.05, 2.35 + i * .3, .4 + i * .03], 'in']] })), say('STACK', 1.0, 5.0, 1.70, '#ffd23c', { w: 1.5 })] });
}
