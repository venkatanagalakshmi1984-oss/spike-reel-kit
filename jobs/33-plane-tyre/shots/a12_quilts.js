// Chalikaalamlo naayanamma kappukune duppatla laagaa: like Naayanamma's winter blankets.
import { Wd, cot, homeS, quiltP, say, show } from './ptyre.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const Q = ['#ff8fb8', '#3ddc84', '#ffd23c', '#58b4e6'];
  return show(stage, dur, { set: st => homeS(st, '#cfe0f0'), cam: [2.8, 9.6, 8.5], items: [{ o: cot(3.7), at: [0, 1.1, .8] }, ...Q.map((c, i) => ({ o: quiltP(2.7 - i * .1, c), at: [.35, 6.2, 1.0 + i * .05], mv: [[0.27 + i * .42, 0.62 + i * .42, [.35, 1.75 + i * .4, 1.0 + i * .05], 'in']] })), say('LIKE GRANDMA\'S', 0, 5.75, 1.07, '#8338ec', { z: 1.6, hide: 1.95 }), say('WINTER BLANKETS!', 0, 5.75, 2.01, '#e01b1b', { z: 1.6 })], who: [['amma', -1.2, 2.6, 'happy up smile - hairc:#c9ccd1 shirt:#8f5bd6', { z: .7, y: .45 }]] });
}
