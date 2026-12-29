// Aa karakara sabdam koodaa anduke: that crisp sound is also because of this.
import { Wd, flat, lineP, noteC, say, show } from './note.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const N = noteC(2.8, 'happy');
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.5, 8.3], items: [{ o: N, at: [0, 3.0, .5], jit: .05 }, ...[-1, 1].map(s => ({ o: lineP(), at: [s * 1.45, 4.2, .8], pop: 0.42, rot: s * -.5, pulse: [.15, 12] })), say('KARA KARA!', 0, 5.7, 0.37, '#e01b1b', { hide: 1.52 }), say('BECAUSE OF COTTON', 0, 5.7, 1.57, '#1f9d4d')], shake: [0.42, 0.62], f: t => { N.scale.x = 1 - .09 * Math.abs(Math.sin(t * 16)); } });
}
