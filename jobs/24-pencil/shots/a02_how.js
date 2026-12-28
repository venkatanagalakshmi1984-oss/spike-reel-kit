// Deeni lopaliki aa nallani kaddi elaa vellindi: how did the black rod get inside.
import { Wd, arrow2, flat, mark, pencil, say, show } from './pencil.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.4, 8.4], items: [{ o: pencil(1.1, 4.3, '#ffc21a', 'worry'), at: [-.45, 3.2, .4] }, { o: arrow2(1.1, '#e01b1b'), at: [.75, 5.0, .9], rot: Math.PI, pop: 0.87, bob: [.1, 9] }, { o: mark('?', 1.3), at: [1.15, 3.2, .8], pop: 2.17, sway: [.15, 7] }, say('HOW DID IT GET IN?', 0, 5.85, 2.16, '#e01b1b')] });
}
