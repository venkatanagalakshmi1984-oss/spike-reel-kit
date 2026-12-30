// Tea glassuni nela meeda dorlinchandi, nerugaa velladu, gundrangaa tirugutundi: roll it on the floor, it does not go straight, it goes round.
import { Wd, flat, rollG2, say, show } from './trn.js';
export async function build({ dur = 4.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = rollG2(3.7);
  return show(stage, dur, { set: ['flat', '#e0b47c', '#b98548', false], cam: [3.0, 9.8, 8.5], items: [{ o: R, at: [0, 3.0, .4] }, say('ROLL IT ON THE FLOOR', 0, 5.8, 0.47, '#2f7fd0', { hide: 2.15 }), say('NOT STRAIGHT...', 0, 5.8, 2.19, '#8338ec', { hide: 3.25 }), say('IT GOES ROUND!', 0, 5.8, 3.31, '#e01b1b')], shake: [3.37], f: t => R.userData.set(Math.max(0, (t - 1.27) / 3.0)) });
}
