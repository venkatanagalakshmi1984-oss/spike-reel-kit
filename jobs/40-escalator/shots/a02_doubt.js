// Maa baabai doubt, inni metlu ekkada daachaaru: Baabai asks where so many steps are hidden.
import { Wd, boxS, cardQ, flat, mallS, say, show } from './esc.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.3], who: [['babai', -.95, 2.9, 'dot up flat THINK', { z: 1.1 }]], items: [{ o: boxS(1.7), at: [.9, 3.5, .8], pop: 1.31 }, { o: cardQ('?', .85), at: [.2, 4.8, .9], pop: 2.05, sway: [.2, 6] }, say('BABAI HAS A DOUBT', 0, 5.75, 0.27, '#2f7fd0', { hide: 1.27 }), say('WHERE DID THEY HIDE?', 0, 5.75, 1.31, '#8338ec')] });
}
