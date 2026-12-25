// Ala adugutundi Nenu oopite oogaventi: the wave complains: why do you not shake when I shake you.
import { Wd, cutSea, front, say, show, waveGuy } from './cruise.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.6);
  return show(stage, dur, { set: 'none', cam: [3.2, 9.8, 9], items: [{ o: waveGuy(2.6, 'evil'), at: [-.95, 2.9, .9], jit: .03, bob: [.12, 9] }, { o: front(1.9, 'smug'), at: [1.05, 2.8, 0] }, say('WHY NOT SHAKING?', 0, 6.1, 1.12, '#2f7fd0')], f: t => w(t) });
}
