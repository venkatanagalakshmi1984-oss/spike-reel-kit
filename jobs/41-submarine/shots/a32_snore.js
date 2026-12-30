// Maa taatayya gurakato modati roje dorikipotaaru: with Grandpa's snoring they are found on day one.
import { Wd, boom, bunkT, drivS, say, show, zzP } from './sub.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = bunkT(3.6);
  return show(stage, dur, { set: st => drivS(st), cam: [2.9, 9.4, 8.2], items: [{ o: B, at: [0, 2.95, .8], jit: .02 }, { o: zzP(1.0), at: [-.3, 4.2, 1.0], pop: 0.43, pulse: [.15, 7] }, { o: boom('GURR!', 1.3), at: [1.05, 4.15, 1.0], pop: 0.91, pulse: [.1, 12] }, say('GRANDPA SNORES...', 0, 5.65, 0.43, '#2f7fd0', { hide: 1.63 }), say('FOUND ON DAY ONE!', 0, 5.65, 1.67, '#e01b1b')], shake: [0.98, 2.43], f: t => B.userData.set((t - 0.03) * .8) });
}
