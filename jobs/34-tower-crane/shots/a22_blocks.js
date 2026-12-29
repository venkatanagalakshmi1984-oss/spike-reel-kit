// Inko vaipu pedda concrete dimmelu: big concrete blocks on the other side.
import { Wd, craneG, ring, say, show, skyS } from './crane.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(1, 5.4, 'smug', .8);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.3, 8.1], items: [{ o: C, at: [-.75, 1.4, .4] }, { o: ring(1.5, '#e01b1b'), at: [.92, 3.0, .9], pop: 1.58, pulse: [.06, 8] }, say('ON THE OTHER SIDE', 0, 5.65, 0.53, '#2f7fd0', { hide: 1.49 }), say('BIG CONCRETE BLOCKS', 0, 5.65, 1.53, '#e01b1b')], shake: [1.63] });
}
