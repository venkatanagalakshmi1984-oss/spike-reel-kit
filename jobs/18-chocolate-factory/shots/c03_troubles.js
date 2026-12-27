// Naa kashtaalu neeku telusaa: the chocolate cries; the girl listens with a guilty face.
import { Wd, bar, room, say, show } from './choco.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 8.9], who: [['lady', -1.0, 2.9, 'wide worried wavy PRAY', { z: 1.4 }]], items: [{ o: bar(1.9, 'sad'), at: [.9, 3.2, 1.5], sway: [.08, 7] }, say('MY SAD STORY', 0, 5.75, 0.28, '#2f7fd0')] });
}
