// Daachi pedithe andarikee kaavaali: a locked box, everyone reaches for it.
import { Wd, flat, hopA, lockBox, mk, play, say, sm } from './mango.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return play(stage, dur, { set: ['flat', '#ffe08a', '#ff8a3c'], keys: [[0, [0, 2.9, 9.4], [0, 2.55, 0]], [dur, [0, 2.8, 8.7], [0, 2.45, 0]]],
    toons: [{ who: 'pedda', h: 2.9, z: .7, looks: { a: ['- - grin PUSH', mk('joy')] }, pos: t => [sm(t, 0.90, 1.40, -3.4, -1.25), hopA(t, 11, .12), -.12] }, { who: 'pinni', h: 2.8, z: .6, looks: { a: 'wide up grin PUSH' }, pos: t => [sm(t, 1.00, 1.50, 3.4, 1.3), hopA(t + .1, 11, .12), .12, -1, 1] }, { who: 'chinna', h: 2.4, z: .3, looks: { a: ['- - open UP', mk('wide')] }, pos: t => [-.42, sm(t, 1.20, 1.45, .1, 1.25) + hopA(t, 12, .15), 0, 1, t > 1.15 ? 1 : 0] }, { who: 'guy', h: 2.6, z: .25, looks: { a: 'happy up grin UP' }, pos: t => [.5, sm(t, 1.30, 1.55, .1, 1.2) + hopA(t + .2, 12, .15), 0, 1, t > 1.25 ? 1 : 0] }],
    items: [{ o: lockBox(2.1), at: [0, 1.75, 1.3], pop: 0.05, jit: .02 }, say('LOCKED =', 0, 5.3, 0.20, '#1c1612', { hide: 1.35 }), say('I WANT IT!', 0, 5.3, 1.40, '#e01b1b', { pulse: [.04, 14] })], shake: [[1.45, .06]] });
}
