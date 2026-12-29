// Natta koodaa navvutundi: even a snail laughs.
import { Wd, say, show, skyS, snailP } from './metro.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#8fd6a0', '#eaffdf'), cam: [2.9, 9.4, 8.2], items: [{ o: snailP(3.2, 'happy'), at: [0, 2.8, .5], hop: [.14, 10] }, say('HA HA HA!', 0, 5.6, 0.75, '#e01b1b')], shake: [0.83] });
}
