// Cheekatlo plate arustundi, ikkada unnaa, nannu choodu: the glowing plate waves and screams in the dark.
import { M, Wd, flat, glowP, plateP, say, show } from './plate.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#10142e', '#05070f', false], cam: [3.0, 9.4, 8.5], items: [{ o: glowP(4.6), at: [0, 3.0, .4], pulse: [.08, 9] }, { o: plateP(3.1, 'shout'), at: [0, 2.7, .8], hop: [.14, 11], jit: .01 }, say("I'M HERE!", 0, 5.55, 1.87, '#ffd23c', { hide: 2.62 }), say('LOOK AT ME!', 0, 5.55, 2.67, '#ff7a1a')], shake: [1.87, 2.67] });
}
