// Meekemaina pichchaa: Ammamma shouts, are you mad.
import { Wd, breathe, flat, hopA, orchard, play, say, tree } from './mango.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: 2.2, z: -4, s: .8 });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.2, 2.8, 7.8], [.2, 2.3, 0]], [dur, [.3, 2.8, 7.2], [.3, 2.25, 0]]],
    toons: [{ who: 'amma', h: 3.1, z: 1.0, looks: { a: 'wide angry shout HEAD', b: 'wide angry open point' }, seq: [[0, 'a/b']], pos: t => [-.55 + .03 * Math.sin(t * 40), hopA(t, 14, .08), -.05] }, { who: 'tata', h: 2.8, z: .3, looks: { a: 'dot up flat' }, pos: t => [1.15 , 0, .12, 1, breathe(t)] }],
    items: [say('ARE YOU MAD?!', .1, 4.25, 0.10, '#e01b1b', { w: 2.6, pulse: [.03, 26] })], f: t => tr.sway(t) });
}
