// Ippudu Tiger kooda team lo undi: the thieves carry Tiger over their heads like a champion, he wears a bandit mask.
import { Wd, hopA, mk, orchard, play, say, slider, tiger } from './mango.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  /* night: true */ const sl = slider(scene, 7, 3.2, -2.6), d = tiger(2.7, 'bandit');
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.5, 3.1, 10.2], [.1, 2.85, 0]], [dur, [-.3, 3.0, 9.3], [0, 2.75, 0]]],
    toons: [{ who: 'pedda', h: 2.75, z: 1.1, legs: () => 'walk', ph: ['W0', 'W1'], looks: { a: ['- - grin UP', mk('joy')], b: ['- - smirk UP', mk('left')] }, seq: [[0, 'a'], [1.20, 'b'], [1.80, 'a']], pos: t => [.95, hopA(t, 9, .14), .05 * Math.sin(t * 9)] },
      { who: 'chinna', h: 2.7, z: 1.2, legs: () => 'walk', ph: ['W0', 'W1'], looks: { a: ['- - grin UP', mk('joy')] }, pos: t => [-.95, hopA(t + .12, 9, .14), .05 * Math.sin(t * 9 + 1)] }],
    items: [{ o: d, at: [0, 3.6, 1.0] }, say('NEW MEMBER!', 0, 5.7, 1.25, '#ffd23c')],
    f: (t, { I }) => { sl(t, 2.6); d.userData.wag(t, 9); I[0].g.position.y = 3.62 + hopA(t + .06, 9, .22); I[0].g.rotation.z = .07 * Math.sin(t * 9); } });
}
