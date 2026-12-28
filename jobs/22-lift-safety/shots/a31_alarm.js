// Alarm button nokki saayam vache varaku lopale undandi: press the alarm and stay inside until help comes.
import { Wd, btnP, flat, handP, say, show } from './lift.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.8, 8.6], items: [{ o: btnP(2.5, 'ALARM'), at: [0, 3.2, .4], pulse: [.02, 14] }, { o: handP(1.1), at: [.9, 1.5, 1.2], rot: .4, mv: [[0.33, 0.68, [.3, 2.7, 1.2], 'in'], [0.93, 1.23, [.8, 2.0, 1.2]]] }, say('PRESS THE ALARM', 0, 5.75, 0.13, '#e01b1b', { hide: 2.08 }), say('STAY INSIDE', 0, 5.75, 2.14, '#1f9d4d')], shake: [0.68] });
}
