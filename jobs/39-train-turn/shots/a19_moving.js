// Akkada kadile pattaalu untaayi, konalu kattilaa sannam: there are moving rails there, tips thin like a knife.
import { Wd, flat, knifeS, say, show, tipsP } from './trn.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tipsP(3.5);
  return show(stage, dur, { set: ['flat', '#d9dee3', '#98a4ae', false], cam: [3.0, 9.7, 8.4], items: [{ o: T, at: [0, 3.1, .4] }, { o: knifeS(1.7), at: [0, 2.5, .9], pop: 2.61, sway: [.12, 7] }, say('MOVING RAILS!', 0, 5.75, 0.63, '#e01b1b', { hide: 2.03 }), say('TIPS THIN AS A KNIFE', 0, 5.75, 2.07, '#8338ec')], f: t => T.userData.set(.5 + .5 * Math.sin((t - 0.53) * 3.2)) });
}
