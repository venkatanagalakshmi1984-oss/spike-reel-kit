// Talakindulugaa padukunnaa okate: even sleeping upside down is the same.
import { Wd, bagP, isS, say, show } from './spc.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.4, 8.2], items: [{ o: bagP(2.2, { tie: true, m: 'z' }), at: [-.9, 3.4, .7] }, { o: bagP(2.2, { tie: true, m: 'z', k: 'pinni', c: '#8338ec' }), at: [.95, 3.4, .8], rot: Math.PI, pop: 0.17 }, say('UPSIDE DOWN? SAME!', 0, 5.65, 0.17, '#8338ec')] });
}
