// Pilotla gadilo maatalu sabdaalu koodaa record chestundi: it also records talk and sounds in the cockpit.
import { Wd, bbP, cockS, radio, say, show } from './bbox.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = radio(scene, 4, '#ff7a1a');
  return show(stage, dur, { set: st => cockS(st), cam: [2.9, 9.8, 8.7], who: [['pilot', -1.05, 2.7, 'happy up open ONE', { z: .9 }], ['pilot', 1.05, 2.7, 'happy up grin OPEN hat:police', { z: .9 }]], items: [{ o: bbP(1.5, 'happy'), at: [0, 1.2, 1.5] }, say('PILOTS TALK', 0, 5.65, 0.73, '#2f7fd0', { hide: 2.19 }), say('IT RECORDS!', 0, 5.65, 2.25, '#e01b1b')], f: t => R(t, t > 1.33 ? 1 : 0, [0, 3.2, 1.3], [0, 1.7, 1.3], .4, 1.0, .9) });
}
