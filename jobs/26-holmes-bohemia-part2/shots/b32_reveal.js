// Aa kurraadu maga veshamlo unna Irene: that young man was Irene in disguise.
import { HOLD, Wd, burst, flat, london, say, show, steam } from './holmes.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const B = burst(stage.scene, 50, '#ffd23c', .07), S = steam(stage.scene, 16, '#ffffff', .6);
  return show(stage, dur, { set: st => london(st, 'row', { night: true }), cam: [2.9, 9.6, 8.5], who: [['boy', -.6, 3.2, [[0, 'dot smug smirk hips'], [1.93, 'happy smug grin hips']], { z: 1.0, hide: 2.79 }], ['irene', -.6, 3.2, 'happy smug grin wave', { z: 1.0, pop: 2.79 }], ['holmes', 1.15, 2.8, [[0, 'dot flat flat THINK'], [2.83, 'shock up open HOLD']], { z: 1.3 }]], items: [say('THAT YOUNG MAN...', 0, 5.6, 0.33, '#2f7fd0', { hide: 2.77 }), say('WAS IRENE!', 0, 5.6, 2.81, '#e01b1b')], f: t => { B(t, 2.79, [-.6, 2.8, 1.5], 2.2, .5); S(t, t > 2.63 && t < 3.03 ? .9 : 0, -.6, .6, 1.4, 2.6, .8); }, shake: [2.83] });
}
