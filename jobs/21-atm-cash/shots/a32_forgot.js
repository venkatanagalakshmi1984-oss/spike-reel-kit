// Aa goduguni ATM lone marchipoyaadu: he leaves the umbrella in the ATM room.
import { Wd, atmP, atmS, pinB, say, show, umb } from './cash.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => atmS(st), cam: [2.9, 9.8, 8.7], who: [['tata', -.4, 2.9, 'happy up - wave', { z: 1.3, mv: [[0.63, 1.83, -1.25]] }]], items: [{ o: atmP(1.8, 'BYE BYE', 'smug'), at: [.1, 2.5, .3] }, { o: umb(1.5), at: [1.1, 2.35, .9], rot: .2 }, { o: pinB(4, .9), at: [1.03, 2.7, 1.1], rot: .2 }, say('FORGOT IT!', 0, 5.75, 1.53, '#e01b1b')], shake: [1.58] });
}
