// dongalu paaripotharu: the thieves run for their lives, arms in the air.
import { Wd, dust, hopA, mk, orchard, play, run, say, slider } from './mango.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const sl = slider(scene), du = dust(scene), d2 = dust(scene);
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.4, 3.0, 9.4], [.2, 2.55, 0]], [dur, [-.2, 2.8, 8.7], [0, 2.45, 0]]],
    toons: [{ who: 'pedda', h: 3.1, z: 1.3, ph: ['R0', 'R1'], legs: () => 'run', looks: { a: ['- - open FLAIL1 +sweat', mk('wide')], b: ['- - shout FLAIL2 +sweat', mk('wide')] }, seq: [[0, 'a/b']], pos: t => [.85 + .12 * Math.sin(t * 5), hopA(t, 14, .22), -.16] },
      { who: 'chinna', h: 2.6, z: 1.5, ph: ['R0', 'R1'], legs: () => 'run', looks: { a: ['- - shout FLAIL2 +sweat', mk('wide')], b: ['- - open FLAIL1 +sweat', mk('wide')] }, seq: [[0, 'a/b']], pos: t => [-1.0 + .16 * Math.sin(t * 6 + 1), hopA(t + .1, 15, .26), -.2] }],
    items: [say('AAAAAH!', 0, 5.3, 0.10, '#ffd23c', { pulse: [.05, 22] })],
    f: t => { sl(t, 9); du(t, .7, 0, 1.3); d2(t + .3, -1.2, 0, 1.5); } });
}
