// Ika nenu pilot: now I am a pilot.
import { Wd, say, show, skyS } from './ptyre.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [2.9, 9.4, 8.3], who: [['babai', 0, 3.2, 'happy smug grin UP hat:police', { z: 1.2, bob: .1 }]], items: [say('I AM A PILOT!', 0, 5.6, 0.33, '#e01b1b')], shake: [0.67] });
}
