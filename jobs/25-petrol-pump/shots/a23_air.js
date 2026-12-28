// Gaali ottidi chaalu: air pressure is enough.
import { Wd, airP, flat, say, show } from './pump.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.4, 8.3], items: [{ o: airP(3.2, 'smug'), at: [0, 2.9, .5], pulse: [.05, 9] }, say('AIR IS ENOUGH!', 0, 5.6, 0.10, '#1f9d4d')], shake: [0.55] });
}
