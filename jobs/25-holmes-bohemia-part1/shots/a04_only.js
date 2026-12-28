// Kaapaadedi okkade: only one man can save him.
import { Wd, flat, say, shadowM, show } from './holmes.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [2.9, 9.6, 8.5], items: [{ o: shadowM(2.9), at: [0, 3.0, .5], pulse: [.03, 6] }, say('ONLY ONE MAN...', 0, 5.55, 0.99, '#ffd23c')] });
}
