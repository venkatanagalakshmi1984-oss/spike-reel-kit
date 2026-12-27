// Acham egg roll laage: it looks just like an egg roll; Baabai wants to bite.
import { REACH, Wd, eggRoll, room, say, show } from './ev.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['babai', -1.15, 2.9, [[0, 'happy up grin REACH'], [1.00, 'wide up open REACH']], { z: 1.4 }]], items: [{ o: eggRoll(2.3), at: [.7, 3.0, 1.6], sway: [.08, 8] }, say('EGG ROLL!', 0, 5.5, 0.60, '#ffd23c')] });
}
