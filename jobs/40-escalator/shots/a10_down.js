// Kindaki vachche mettu talakindulugaa khaaleegaa vastundi: the step coming down is upside down and empty.
import { Wd, arrow2, flat, say, show, stepG } from './esc.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#3a4252', '#1c222c', false], cam: [3.0, 9.4, 8.2], items: [{ o: stepG(2.9, 'happy'), at: [0, 3.3, .6], rot: Math.PI, hop: [.05, 5] }, { o: arrow2(1.0, '#ffd23c'), at: [1.4, 4.3, .9], rot: -Math.PI / 2, pop: 0.23, bob: [.12, 7] }, say('COMING DOWN:', 0, 5.65, 0.07, '#2f7fd0', { hide: 1.13 }), say('UPSIDE DOWN!', 0, 5.65, 1.17, '#8338ec', { hide: 2.11 }), say('AND EMPTY!', 0, 5.65, 2.15, '#e01b1b')], shake: [2.23] });
}
