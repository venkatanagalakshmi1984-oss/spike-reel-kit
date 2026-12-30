// Paiki cheragaane aa daarulu metlani chadunu chestaayi: at the top the tracks make the steps flat.
import { TOP, Wd, arrow2, flat, say, show, trackP } from './esc.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = trackP(3.8, { top: true });
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.2], items: [{ o: T, at: [0, 3.2, .5] }, { o: arrow2(.8, '#e01b1b'), at: [.7, 4.6, .9], rot: -Math.PI / 2, pop: 1.27, bob: [.1, 8] }, say('AT THE TOP...', 0, 5.75, 0.09, '#2f7fd0', { hide: 2.47 }), say('THEY GO FLAT!', 0, 5.75, 2.51, '#e01b1b')], f: t => T.userData.set((t - -0.03) * .45) });
}
