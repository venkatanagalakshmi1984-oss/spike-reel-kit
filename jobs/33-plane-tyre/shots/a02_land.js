// Mari vandala tannula vimaanam dhabelmani digite: and when a plane of hundreds of tons lands with a thud.
import { Wd, boom, clamp01, jetP, puffC, runS, say, show } from './ptyre.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.8, 8.7], items: [{ o: jetP(3.5, 'happy', { gear: 1 }), at: [-3.6, 5.2, .5], rot: .1, mv: [[0.13, 1.95, [0, 2.75, .5], 'in']] }, { o: puffC(1.0), at: [-.4, 1.95, .9], pop: 1.98 }, { o: puffC(.8), at: [1.2, 1.95, .9], pop: 2.03 }, { o: boom('DHABEL!', 2.2), at: [0, 4.4, 1.0], pop: 1.95 }, say('HUNDREDS OF TONS', 0, 5.75, 0.43, '#2f7fd0', { hide: 1.93 })], shake: [[1.98, .14], 2.23], f: (t, { I }) => { I[0].g.rotation.z = .1 * (1 - clamp01((t - 1.83) / .3)); } });
}
