// Samaadhaanam, neella metlu: the answer, water steps.
import { Wd, say, shipS, show, skyS, stepG } from './canal.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = stepG(4.2);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [0, 2.9, .5], pop: 0.70 }, { o: shipS(.92, 'happy'), at: [G.userData.p[0][0], 2.9 + G.userData.p[0][1] + .15, .4], pop: 1.50 }, say('THE ANSWER...', 0, 5.75, 0.20, '#2f7fd0', { hide: 1.10 }), say('WATER STEPS!', 0, 5.75, 1.17, '#e01b1b')], shake: [1.20] });
}
