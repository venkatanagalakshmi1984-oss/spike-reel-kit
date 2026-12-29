// Modati adugu, topic: step one, the topic.
import { Wd, flat, say, show, stepP } from './ebook.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.4, 8.2], items: [{ o: stepP(1, 2.4), at: [0, 3.3, .5], pop: 0.09, pulse: [.03, 8] }, say('TOPIC!', 0, 5.6, 0.85, '#e01b1b')], shake: [0.88] });
}
