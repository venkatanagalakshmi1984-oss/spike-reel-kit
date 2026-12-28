// Appatlo delete button ledu mari: there was no delete button in those days.
import { Wd, X, flat, keyP, say, show } from './holmes.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [2.9, 9.4, 8.5], items: [{ o: keyP(3.4), at: [0, 3.3, .5], pulse: [.03, 9] }, { o: X(2.0), at: [0, 3.3, 1.0], pop: 1.11 }, say('NO DELETE BUTTON!', 0, 5.5, 1.11, '#1c1612')], shake: [1.15] });
}
