// FREE ga isthe andarikee anumaanam: the same box open and free, everyone backs away.
import { Wd, flat, lockBox, mango, mk, play, say, sm } from './mango.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return play(stage, dur, { set: ['flat', '#cfe0ea', '#5f7f9c'], keys: [[0, [0, 2.8, 8.9], [0, 2.45, 0]], [dur, [0, 2.9, 9.6], [0, 2.5, 0]]],
    toons: [{ who: 'pedda', h: 2.9, z: .7, legs: t => t > 1.10 ? 'walk' : '', looks: { a: ['- - flat THINK', mk('sus')] }, pos: t => [sm(t, 1.10, 2.20, -1.15, -1.38), 0, .1] }, { who: 'pinni', h: 2.8, z: .6, legs: t => t > 1.10 ? 'walk' : '', looks: { a: 'half worried flat THINK' }, pos: t => [sm(t, 1.10, 2.20, 1.15, 1.38), 0, -.1, -1, 1] }],
    items: [{ o: lockBox(2.1, true), at: [0, 1.75, 1.2], pop: 0.05 }, { o: mango(.8, 'happy'), at: [-.35, 2.62, 1.25], pop: 0.15, hop: [.12, 8] }, { o: mango(.8, 'happy'), at: [.4, 2.6, 1.3], pop: 0.25, hop: [.12, 9] }, say('FREE =', 0, 5.3, 0.20, '#1f9d4d', { hide: 1.20 }), say('SOMETHING FISHY!', 0, 5.3, 1.25, '#8338ec')] });
}
