// Tanu kattina godane tanni munduki jarugutundi: it kicks the wall it built and moves ahead.
import { Wd, arrow2, clamp01, earthS, pushG, say, show } from './metro.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = pushG(3.8, 'happy');
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.6, 8.4], items: [{ o: P, at: [-.12, 2.95, .5] }, { o: arrow2(1.3, '#1f9d4d'), at: [.6, 4.6, .9], pop: 1.72, bob: [.08, 8] }, say('THE WALL IT BUILT...', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.21 }), say('KICK! AND GO AHEAD', 0, 5.75, 1.26, '#e01b1b')], f: t => P.userData.set(clamp01((t - 1.23) / 1.2)), shake: [1.33] });
}
