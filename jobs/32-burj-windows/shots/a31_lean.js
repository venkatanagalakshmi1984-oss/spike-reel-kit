// Meeru intlo kitikee bayatiki eppudoo vangakandi: never lean out of the window at home.
import { T, Wd, flat, leanD, noSign, say, show } from './burjw.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.6, 8.4], items: [{ o: noSign(3.0, leanD), at: [0, 2.9, .6], pop: 0.20, pulse: [.03, 8] }, say('AT HOME, NEVER', 0, 5.7, 0.68, '#1c1612', { hide: 2.15 }), say('DON\'T LEAN OUT!', 0, 5.7, 2.22, '#e01b1b')], shake: [2.25] });
}
