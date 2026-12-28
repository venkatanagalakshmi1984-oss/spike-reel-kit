// Plan rendu Tiger: plan two, Tiger the fierce dog, with a spiked collar and lightning rays.
import { Wd, flat, play, say, squash, tiger } from './mango.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = tiger(3.7, 'fierce');
  return play(stage, dur, { set: ['flat', '#ffb37a', '#b3231c'], keys: [[0, [0, 3.2, 10.0], [0, 3.1, 0]], [0.90, [0, 3.2, 9.6], [0, 3.1, 0]], [1.15, [.5, 3.2, 7.6], [.5, 3.0, 0]], [dur, [.5, 3.2, 7.2], [.5, 3.0, 0]]],
    items: [{ o: d, at: [0, 7.6, .6], mv: [[0.15, 0.45, [0, 3.0, .6], 'in']], jit: .02 }, say('PLAN 2', 0, 5.7, 0.20, '#2f7fd0', { hide: 1.00 }), say('GRRRR!', .5, 5.1, 1.15, '#ffd23c', { w: 2.2, pulse: [.04, 30] })],
    shake: [[0.45, .12], [1.15, .06], [1.50, .05], [1.85, .05]], f: (t, { I }) => { d.userData.wag(t, 4); const [a, b] = squash(t, 0.45, .35); I[0].g.scale.set(a, b, 1); } });
}
