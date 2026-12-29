// Modata oka golusu daanni mellagaa konda paiki laagutundi: first a chain pulls it slowly up the hill.
import { Wd, arrow2, climbG, say, show, skyS } from './coaster.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = climbG();
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.8, 8.6], items: [{ o: G, at: [0, 3.2, .3] }, { o: arrow2(1.0, '#1f9d4d'), at: [-1.0, 4.75, .9], rot: .42, pop: 2.57, bob: [.08, 7] }, say('FIRST, A CHAIN', 0, 5.8, 0.67, '#2f7fd0', { hide: 1.77 }), say('PULLS IT UP SLOWLY', 0, 5.8, 1.83, '#1f9d4d')], f: t => G.userData.set(t * .5) });
}
