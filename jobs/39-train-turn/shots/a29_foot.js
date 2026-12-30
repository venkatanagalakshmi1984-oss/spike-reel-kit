// Kadile pattaala madhya kaalu irukkunte chaalaa pramaadam: a foot stuck between the moving rails is very dangerous.
import { Wd, flat, redX, say, shoeT, show, warnT } from './trn.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9dee3', '#98a4ae', false], cam: [3.0, 9.6, 8.2], items: [{ o: shoeT(3.4), at: [0, 3.0, .4] }, { o: warnT(1.3), at: [1.05, 4.2, .9], pop: 2.07, pulse: [.06, 12] }, { o: redX(1.7), at: [0, 3.0, 1.0], pop: 2.49 }, say('FOOT CAN GET STUCK', 0, 5.75, 1.17, '#8338ec', { hide: 2.07 }), say('VERY DANGEROUS!', 0, 5.75, 2.11, '#e01b1b')], shake: [2.52] });
}
