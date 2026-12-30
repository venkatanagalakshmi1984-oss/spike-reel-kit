// Baruvu perigindi, budung: it got heavy, budung.
import { Wd, say, show, splashP, subX, topS, watG } from './sub.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = subX(3.4, { k0: 1, crew: 'h' });
  return show(stage, dur, { set: st => topS(st), cam: [3.0, 9.5, 8.2], items: [{ o: X, at: [0, 4.0, .5], mv: [[0.73, 1.53, [0, 2.7, .5], 'in']] }, { o: watG(5.4, 7), at: [0, .4, 1.0] }, { o: splashP(2.0), at: [0, 4.1, 1.2], pop: 1.09 }, say('NOW IT IS HEAVY', 0, 5.75, 0.09, '#8338ec', { hide: 1.05 }), say('BUDUNG!', 0, 5.75, 1.09, '#e01b1b')], shake: [1.18] });
}
