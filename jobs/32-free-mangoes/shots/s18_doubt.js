// FREE naa, edo teda undi: poison, camera, police, the thieves imagine every danger.
import { Wd, breathe, cloudy, flat, mk, play } from './mango.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return play(stage, dur, { set: ['flat', '#8a78e0', '#2a1c5a'], keys: [[0, [0, 2.9, 9.8], [0, 2.55, 0]], [dur, [0, 2.8, 9.2], [0, 2.5, 0]]],
    toons: [{ who: 'pedda', h: 3.0, z: 1.2, lit: .4, looks: { a: ['- - flat THINK', mk('sus')], b: ['- - wavy THINK +sweat', mk('up')] }, seq: [[0, 'a'], [1.20, 'b'], [2.00, 'a']], pos: t => [-.85, 0, .04 * Math.sin(t * 5), 1, breathe(t, .015, 8)] }, { who: 'chinna', h: 2.7, z: 1.4, lit: .4, looks: { a: ['- - wavy PRAY +sweat', mk('wide')], b: ['- - open HEAD +sweat', mk('wide')] }, seq: [[0, 'a'], [1.90, 'a/b']], pos: t => [.95 + .03 * Math.sin(t * 55), 0] }],
    items: [{ o: cloudy('POISON?', 2.15), at: [-1.0, 4.75, .8], pop: 0.60, bob: [.05, 5] }, { o: cloudy('CAMERA?', 2.15), at: [1.0, 5.25, .7], pop: 1.30, bob: [.05, 6] }, { o: cloudy('POLICE?', 2.15), at: [.15, 3.85, .6], pop: 2.00, bob: [.05, 7] }] });
}
