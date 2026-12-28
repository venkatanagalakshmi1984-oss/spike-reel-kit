// Paapam chakram arustundi nidralo unnaa baaboo cheppi dinchochugaa: poor wheel shouts, I was asleep, you could have told me before landing.
import { Wd, gearP, runS, say, show, zzz } from './ptyre.js';
export async function build({ dur = 4.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.6, 8.3], items: [{ o: gearP(1.9, 'shout'), at: [0, 3.75, .6], jit: .014 }, { o: zzz(.8), at: [1.3, 3.9, .8], pop: 1.77, hide: 2.77 }, say('THE WHEEL SHOUTS', 0, 5.8, 0.57, '#2f7fd0', { z: 1.6, hide: 1.77 }), say('I WAS SLEEPING!', 0, 5.8, 1.83, '#8338ec', { z: 1.6, hide: 2.83 }), say('WARN ME FIRST!', 0, 5.8, 2.89, '#e01b1b', { z: 1.6 })], shake: [1.02, 2.92] });
}
