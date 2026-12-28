// Ani raasi bhartato vellipoyindi: she wrote that and left with her husband.
import { Wd, cab, heart, london, say, show } from './holmes.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = cab('#d6245a');
  return show(stage, dur, { set: st => london(st, 'row', { scroll: 6 }), cam: [2.7, 10.4, 9.8], who: [['norton', -1.3, 2.7, 'happy up smile', { z: .75, y: .85, bob: .1, f: 13 }], ['irene', -.55, 2.6, 'happy up grin wave', { z: .82, y: .85, bob: .1, f: 13 }]], items: [{ o: K, at: [.02, .15, 1.0], s: .84 }, { o: heart(.7), at: [-.95, 4.35, 1.2], pop: 1.07, pulse: [.12, 9] }, say('BYE, LONDON!', 0, 5.4, 1.63, '#8338ec')], f: t => K.userData.tick(t), shake: .01 });
}
