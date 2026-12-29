// Tirugutoo mattini raayini korikestundi: it turns and bites soil and rock.
import { Wd, earthS, h1, holeP, rockP, say, show, tbmS } from './metro.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.6, 'angry');
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.6, 8.3], items: [{ o: holeP(5, 1.5), at: [-2.6, 2.95, .3], mv: [[-0.07, 2.33, [-2.1, 2.95, .3]]] }, { o: M, at: [-.95, 2.95, .5], mv: [[-0.07, 2.33, [-.45, 2.95, .5]]], jit: .025 }, ...Array.from({ length: 7 }, (_, i) => ({ o: rockP(.34 + .12 * h1(i), i, i % 2 ? '#8a5a34' : '#8b98a5'), at: [1.45, 2.4 + i * .18, .8], spin: 4 + i, mv: [[0.23 + i * .25, 0.73 + i * .25, [.9 + h1(i) * .9, 4.2 + h1(i + 3) * .8, .9], 'out']] })), say('IT TURNS...', 0, 5.7, 0.12, '#2f7fd0', { hide: 1.28 }), say('AND BITES ROCK!', 0, 5.7, 1.32, '#e01b1b')], f: t => M.userData.turn(t * 7), shake: [1.73] });
}
