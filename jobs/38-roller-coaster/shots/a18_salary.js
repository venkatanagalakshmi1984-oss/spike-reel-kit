// Nelaakharulo maa baabai jeetam laagaa: like Baabai's salary at the month end.
import { Wd, barG, clamp01, homeS, say, show, walletP } from './coaster.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = barG('SALARY', 1.8);
  return show(stage, dur, { set: st => homeS(st, '#ffe0b0'), cam: [2.9, 9.5, 8.3], who: [['babai', -1.05, 2.9, 'dot worried sad hips +sweat', { z: 1.0 }]], items: [{ o: walletP(1.6, 'sad'), at: [.8, 2.6, .7], sway: [.04, 6] }, { o: B, at: [.65, 3.75, .8] }, say('LIKE BABAI\'S SALARY!', 0, 5.7, 0.83, '#8338ec')], f: t => B.userData.set(.5 - .48 * clamp01((t - .4) / 1.0)) });
}
