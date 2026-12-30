// Adi brush kaadu, hechcharika: it is not a brush, it is a warning.
import { Wd, brushP, flat, say, show, warnT } from './esc.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.3, 8.1], items: [{ o: brushP(3.2, 'angry'), at: [0, 2.95, .5], jit: .012 }, { o: warnT(1.5), at: [0, 4.2, .8], pop: 1.49, pulse: [.06, 12] }, say('NOT A BRUSH...', 0, 5.65, 0.12, '#2f7fd0', { hide: 1.45 }), say('A WARNING!', 0, 5.65, 1.49, '#e01b1b')], shake: [1.57] });
}
