// Konni submarinelu neella nunche oxygen tayaaru chesukuntaayi: some submarines make oxygen from water itself.
import { Wd, flat, oxyM, say, show } from './sub.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = oxyM(3.8);
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.3], items: [{ o: M, at: [0, 3.5, .7] }, say('SOME SUBMARINES', 0, 5.75, 0.13, '#2f7fd0', { hide: 1.23 }), say('MAKE OXYGEN FROM WATER', 0, 5.75, 1.27, '#1f9d4d')], f: t => M.userData.set((t - -0.07) * .6) });
}
