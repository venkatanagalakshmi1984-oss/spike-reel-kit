// Veluturulo pedite kanipistaayi: you see them when held to the light.
import { HOLD, Wd, blankN, bulb2, flat, glowP2, say, show } from './note.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#34406e', '#141a38'], cam: [3.0, 9.4, 8.2], items: [{ o: glowP2(5), at: [0, 3.4, .2], pop: 0.15, pulse: [.05, 6] }, { o: bulb2(1.2), at: [0, 4.65, .4] }, { o: blankN(3.1), at: [0, 2.95, .6] }, say('HOLD IT TO THE LIGHT', 0, 5.75, 0.20, '#e01b1b')] });
}
