// Gaaju ranguki koodaa artham undi: bulbs of many colours stand in line.
import { Wd, bulb3, flat, say, show } from './sprink.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#f1f4f8', '#c3cfdd'], cam: [3.0, 9.8, 9], items: [...['#ff8c1a', '#e01b1b', '#ffd23c', '#1f9d4d', '#2f7fd0'].map((c, i) => ({ o: bulb3(.62, c, 'happy'), at: [-1.5 + i * .75, 3.1, .3 + i * .01], pop: 0.20 + i * .13, hop: [.12, 7 + i] })), say('COLOUR = CODE', 0, 5.5, 1.00, '#ffd23c')] });
}
