// Russia lo manchu meeda jaare chekka kondalu: wooden hills in Russia to slide on ice.
import { Wd, clamp01, say, show, sledP, slideAt, slideP, snowS } from './coaster.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = sledP(1.1);
  return show(stage, dur, { set: st => snowS(st), cam: [3.0, 9.8, 8.6], items: [{ o: slideP(4.6), at: [.2, 3.1, .4] }, { o: S, at: [0, 3, .7] }, say('IN RUSSIA', 0, 5.8, 0.08, '#2f7fd0', { hide: 0.90 }), say('WOODEN ICE SLIDES', 0, 5.8, 1.00, '#e01b1b')], f: (t, { I }) => { const [x, y, a] = slideAt(clamp01((t - 0.90) / 2.15), 4.6); I[1].g.position.set(.2 + x - Math.sin(a) * .38, 3.1 + y + Math.cos(a) * .38, .7); I[1].g.rotation.z = a; } });
}
