// Adi tanani taane paiki ettukuntundi: it lifts itself up.
import { Wd, arrow2, clamp01, craneG, say, show, siteS } from './crane.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(3, 3.2, 'happy', .55);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.6], items: [{ o: C, at: [0, 1.0, .5] }, { o: arrow2(1.0, '#1f9d4d'), at: [-1.35, 2.5, .9], rot: Math.PI / 2, pop: 1.28, bob: [.14, 8] }, say('IT LIFTS ITSELF!', 0, 5.8, 0.84, '#1f9d4d')], f: t => { const k = 3 + 2.6 * clamp01((t - 1.20) / .9); C.userData.set(Math.floor(k), (k % 1) * .53); } });
}
