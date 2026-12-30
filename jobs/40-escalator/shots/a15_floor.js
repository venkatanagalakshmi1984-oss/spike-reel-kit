// Anduke chivarlo metlu nela laagaa aipotaayi: so at the end the steps become like a floor.
import { Wd, endP, mallS, say, show } from './esc.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = endP(3.8);
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.2], items: [{ o: F, at: [0, 3.0, .6] }, say('SO AT THE END...', 0, 5.65, 0.23, '#2f7fd0', { hide: 1.63 }), say('IT IS LIKE A FLOOR!', 0, 5.65, 1.67, '#1f9d4d')], f: t => F.userData.set((t - 0.03) * 1.0) });
}
