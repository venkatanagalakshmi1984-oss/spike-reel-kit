// Maa chelli chocolate korakaboyindi: the girl opens her mouth to bite a chocolate bar.
import { REACH, Wd, bar, room, say, show } from './choco.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9], who: [['lady', -.95, 2.9, [[0, 'happy up grin REACH'], [0.80, 'wide up open REACH']], { z: 1.4 }]], items: [{ o: bar(1.7, 'calm'), at: [3.6, 3.4, 1.6], mv: [[0, 0.70, [.85, 3.3, 1.6], 'out']], mood: [[1.24, 'worry']] }, say('CHOCOLATE!', 0, 5.7, 0.85, '#8a6a44')] });
}
