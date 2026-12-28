// Gaali vastunnanta sepu antaa prasaantam: while air comes in, all is calm.
import { Wd, airP, nozP, say, show, skyS } from './pump.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.7], items: [{ o: nozP(2.8, 'calm'), at: [0, 3.0, .6], sway: [.05, 2.2], bob: [.1, 2.4] }, { o: airP(1.2, 'calm'), at: [-1.15, 4.6, .4], bob: [.12, 2] }, { o: airP(1.1, 'calm'), at: [1.2, 1.7, .4], bob: [.12, 2.3] }, say('AIR COMES IN', 0, 5.75, 0.33, '#2f7fd0', { hide: 1.58 }), say('ALL IS CALM', 0, 5.75, 1.65, '#1f9d4d')] });
}
