// Vaana padite sandullonchi neellu kindaki jaaripotaayi: rain water slips down through the gaps.
import { Wd, cutT, flat, flow, rainD, say, show } from './rail.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = flow(scene, 80, '#58b9f5', .08);
  return show(stage, dur, { set: ['flat', '#9fb6cc', '#5d7690'], cam: [3.0, 9.7, 8.6], items: [{ o: cutT(3.7), at: [0, 2.5, .3] }, ...Array.from({ length: 12 }, (_, i) => ({ o: rainD(.1), at: [-1.7 + (i * .62) % 3.4, 6.6, .8], mv: [[0.12 + (i % 6) * .35, 0.77 + (i % 6) * .35, [-1.7 + (i * .62) % 3.4, 3.2, .8], 'lin']], hide: 0.79 + (i % 6) * .35 })), say('RAIN?', 0, 5.7, 0.27, '#2f7fd0', { hide: 1.77 }), say('WATER DRAINS AWAY', 0, 5.7, 1.87, '#1f9d4d')], f: t => F(t, t > 0.87 ? 1 : 0, [0, 3.2, .8], [0, .6, .8], 0, 3.0, .7) });
}
