// Bandekki church ki doosukellindi: her carriage races to the church.
import { Wd, cab, london, say, show } from './holmes.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = cab('#d6245a');
  return show(stage, dur, { set: st => london(st, 'row', { scroll: 7 }), cam: [2.7, 10.4, 9.8], who: [['irene', -.9, 2.7, 'wide angry shout PUSH', { z: .8, y: .85, bob: .1, f: 14 }]], items: [{ o: K, at: [.02, .15, 1.0], s: .84 }, say('TO THE CHURCH!', 0, 5.4, 0.81, '#e01b1b')], f: t => K.userData.tick(t), shake: .012 });
}
