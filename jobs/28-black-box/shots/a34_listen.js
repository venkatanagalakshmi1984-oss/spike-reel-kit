// Poddunne andaroo koorchuni vinnaaru: in the morning everyone sits and listens.
import { Wd, flat, homeS, recP, say, show } from './bbox.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.8, 8.8], who: [['tata', -1.25, 2.6, 'happy smug - hips', { z: .8 }], ['amma', -.45, 2.5, 'dot up flat hips hairc:#c9ccd1 shirt:#8f5bd6', { z: .7 }], ['guy', .45, 2.5, 'wide up flat hips', { z: .7 }], ['pinni', 1.25, 2.4, 'wide up o hips', { z: .8 }]], items: [{ o: recP(1.7, 'happy'), at: [0, .9, 1.5] }, say('NEXT MORNING', 0, 5.6, 0.20, '#2f7fd0', { hide: 1.55 }), say('ALL LISTEN...', 0, 5.6, 1.60, '#1c1612')] });
}
