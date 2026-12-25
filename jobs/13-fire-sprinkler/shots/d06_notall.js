// Saadhaarana sprinklerlu alaa anni okesaari pani cheyavu: three heads; only one sprays, two stay asleep.
import { ROOF, Wd, cross, head, office, say, show, spray2 } from './sprink.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage); const s = spray2(scene, 110);
  return show(stage, dur, { set: 'none', cam: [3.4, 10, 9.2], items: [{ o: head(1.25, { mood: 'sleepy' }), at: [-1.35, ROOF, .4] }, { o: head(1.25, { mood: 'happy' }), at: [0, ROOF, .4], hide: 1.49 }, { o: head(1.25, { broken: true }), at: [0, ROOF, .4], pop: 1.49 }, { o: head(1.25, { mood: 'sleepy' }), at: [1.35, ROOF, .4] }, say('ALL TOGETHER?', 0, 3.2, 1.52), { o: cross(1.5), at: [0, 3.2, 1.9], pop: 2.77 }], shake: [2.77], f: t => s(t, t > 1.52 && t < 2.77 ? 1 : 0, 0, ROOF - 1.9, .5, 1.8, 4) });
}
