// Prapanchamlone pedda cricket stadium mana Ahmedabad lo undi: the biggest cricket stadium in the world.
import { Wd, ball, bigStad, flat, say, show, starP } from './stadium.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.8, 8.7], items: [{ o: bigStad(3.8), at: [0, 3.1, .3], pop: 0.23 }, { o: ball(.6), at: [-1.3, 4.7, .9], hop: [.25, 7], spin: 3 }, say('WORLD\'S BIGGEST', 0, 5.75, 0.95, '#e01b1b', { hide: 2.23 }), say('IN AHMEDABAD!', 0, 5.75, 2.27, '#1f9d4d'), { o: starP(.6), at: [1.4, 4.7, .9], pop: 2.28, spin: 1.5 }], shake: [0.33] });
}
