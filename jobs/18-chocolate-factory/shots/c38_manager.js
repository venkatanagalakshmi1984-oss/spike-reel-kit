// Manager annaadu, sir vaddee nenu tinesaanu: the manager with chocolate on the mouth.
import { CHOC, Wd, bar, flat, say, show } from './choco.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9f0ff', '#8fc6ea'], cam: [2.9, 9.6, 8.7], who: [['boss', .9, 3.0, [[0, 'dot flat - hips'], [1.08, 'happy worried grin PRAY +sweat']], { z: 1.2 }], ['tata', -1.15, 2.8, [[0, 'happy smug - hips'], [2.33, 'shock angry - OPEN']], { z: 1.2 }]], items: [{ o: bar(1.05, 'shout', CHOC, true, false), at: [-.1, 3.9, 1.6], pop: 2.13, jit: .015 }, say('SIR...', .6, 5.5, 1.03, '#4a4f57', { w: 1.7, hide: 1.63 }), say('I ATE IT!', 0, 5.6, 1.73, '#e01b1b')], shake: [2.13] });
}
