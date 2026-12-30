// Lopala oka pedda golusu, cycle chain laagaa: inside is a big chain, like a cycle chain.
import { Wd, bikeP, chainP, flat, say, show } from './esc.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = chainP(3.7);
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.5, 8.3], items: [{ o: C, at: [0, 3.9, .5] }, { o: bikeP(1.7), at: [.1, 2.65, .8], pop: 1.97 }, say('A BIG CHAIN INSIDE', 0, 5.7, 0.23, '#8338ec', { hide: 1.93 }), say('LIKE A CYCLE CHAIN', 0, 5.7, 1.97, '#e01b1b')], f: t => C.userData.set((t - 0.03) * .22) });
}
