// Pakka veedhi godavalu choodaalante: in the next street two black shapes fight.
import { Wd, boom, muzzy, say, show, steam, street } from './cctv.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const p = steam(scene, 30, '#8f9ac0', .7);
  return show(stage, dur, { set: st => street(st), cam: [2.9, 9.8, 9], items: [{ o: muzzy(1.3, '#0a0d1e'), at: [-.7, 2.4, .8], sway: [.25, 15] }, { o: muzzy(1.3, '#0a0d1e'), at: [.7, 2.4, .8], sway: [.25, 13] }, { o: boom('DHAM!', 1.4), at: [0, 3.8, 1.2], pop: 0.50 }, say('NEXT STREET', 0, 5.7, 0.05, '#4a4f57')], shake: .02, f: t => p(t, .7, 0, .8, 1.1, 1.4, 1.3) });
}
