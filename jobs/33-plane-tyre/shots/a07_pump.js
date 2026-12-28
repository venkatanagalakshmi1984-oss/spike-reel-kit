// Cycle pump to kodite deepaavali varaku kottaali: with a cycle pump you must pump until Deepavali.
import { Wd, calP, diyaP, homeS, pumpC, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = pumpC(1.15);
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.7, 8.5], who: [['babai', -.95, 3.0, [[0, 'happy angry grin PUSH'], [1.33, 'sad worried wavy PUSH +sweat']], { z: 1.0 }]], items: [{ o: P, at: [.15, 1.0, 1.2] }, { o: tyreGuy(1.5, 'new', 'smug'), at: [1.15, 1.1, .9] }, { o: calP(1.2, 'DIWALI', '?'), at: [-.75, 4.4, .8], pop: 1.37 }, { o: diyaP(.9), at: [.75, 4.4, .8], pop: 1.53, hop: [.05, 8] }, say('WITH A CYCLE PUMP?', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.33 }), say('PUMP UNTIL DIWALI!', 0, 5.7, 1.37, '#e01b1b')], f: t => P.userData.push(.5 - .5 * Math.cos(t * 13)) });
}
