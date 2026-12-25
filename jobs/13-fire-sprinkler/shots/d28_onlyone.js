// Ae sprinkler vedekkite ade teruchukuntundi: only the middle head over the fire opens; the others watch.
import { ROOF, Wd, flame, head, office, say, show, spray2 } from './sprink.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage); const s = spray2(scene, 130);
  return show(stage, dur, { set: 'none', cam: [3.3, 10.2, 9.2], items: [{ o: head(1.2, { mood: 'smug' }), at: [-1.35, ROOF, .4] }, { o: head(1.2, { mood: 'worry' }), at: [0, ROOF, .4], hide: 1.51, jit: .02 }, { o: head(1.2, { broken: true }), at: [0, ROOF, .4], pop: 1.51 }, { o: head(1.2, { mood: 'happy' }), at: [1.35, ROOF, .4] }, { o: flame(1.6, 'worry'), at: [0, 1.4, .8], hop: [.05, 13], grow: [1.77, 2.87, 1, .5] }, say('ONLY THIS ONE', 0, 3.2, 1.62, '#1f9d4d', { z: 1.3 })], shake: [1.57], f: t => s(t, t > 1.57 ? 1 : 0, 0, ROOF - 1.85, .5, 1.6, 4.2) });
}
