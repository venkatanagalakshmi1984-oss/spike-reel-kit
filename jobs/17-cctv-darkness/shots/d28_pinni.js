// Maa pinnine adagaali: Pinni with binoculars knows everything.
import { HOLD, Wd, cir, pic, rr, say, show, street } from './cctv.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const bn = pic(700, 400, 1.15, g => { for (const x of [170, 530]) { rr(g, x - 110, 70, 220, 280, 50, '#2b3037', '#1c1612', 22); cir(g, x, 210, 84, '#8fd8ff', 16); } rr(g, 280, 150, 140, 90, 20, '#59636b', '#1c1612', 16); });
  return show(stage, dur, { set: st => street(st), cam: [2.9, 9.4, 8.5], who: [['pinni', 0, 3.3, 'wide up grin HOLD', { z: 1.2, bob: .08 }]], items: [{ o: bn, at: [0, 2.62, 1.6] }, say('LIVE NEWS!', 0, 5.55, 0.40, '#ffd23c')] });
}
