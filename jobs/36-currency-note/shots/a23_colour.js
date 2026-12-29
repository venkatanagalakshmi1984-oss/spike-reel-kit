// Daaram rangu maarutundi, pacha nunchi neelam: the thread changes colour, green to blue.
import { Wd, flat, say, show, starP, threadP } from './note.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = threadP(.6, 3.0, '#1f9d4d'), B = threadP(.6, 3.0, '#2f6fd8');
  return show(stage, dur, { set: ['flat', '#fdf6dc', '#e8d6a0'], cam: [3.0, 9.3, 8.1], items: [{ o: G, at: [0, 3.35, .5], hide: 2.57 }, { o: B, at: [0, 3.35, .5], pop: 2.57 }, ...[[-1.2, 4.4], [1.2, 4.3], [-1.2, 2.5], [1.2, 2.6]].map(([x, y], i) => ({ o: starP(.55), at: [x, y, .8], pop: 0.87 + i * .1, spin: 1.5 })), say('THE THREAD CHANGES', 0, 5.6, 0.27, '#8338ec', { hide: 1.65 }), say('GREEN TO BLUE!', 0, 5.6, 1.69, '#2f7fd0')], shake: [2.62] });
}
