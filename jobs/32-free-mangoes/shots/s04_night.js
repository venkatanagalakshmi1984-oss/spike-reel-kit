// Kaani roju raatri dongalu vachevaallu: every night the two thieves tiptoe in with a sack, the mangoes shiver.
import { SPOTS, Wd, bigSack, hopA, mk, orchard, play, sm, tree } from './mango.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  /* night: true */ const tr = tree(scene, { x: .1, s: .9, night: true, mood: 'worry' });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [-.6, 3.1, 10.8], [-.3, 2.75, 0]], [dur, [.2, 2.9, 9.8], [0, 2.6, 0]]],
    toons: [{ who: 'pedda', h: 2.9, z: 1.5, legs: t => Math.floor(t * 2.5) % 3 === 2 ? '' : 'walk', looks: { a: ['- - smirk SNEAK', mk('calm')], b: ['- - smirk SNEAK', mk('left')] }, seq: [[0, 'a'], [1.30, 'b'], [1.80, 'a']], pos: t => [sm(t, 0, dur, -1.9, 1.3), hopA(t, 7.5, .12), .1 + .05 * Math.sin(t * 7)] },
      { who: 'chinna', h: 2.6, z: 1.7, legs: () => 'walk', looks: { a: ['- - grin CARRY', mk('joy')] }, pos: t => [sm(t, 0, dur, -3.5, -.3), hopA(t + .2, 7.5, .14), .08] }],
    items: [{ o: bigSack(1.1), at: [-9, 0, 1.75] }],
    f: (t, { I, P }) => { tr.sway(t); tr.fruit.forEach((m, i) => m.position.x = SPOTS[i][0] + .025 * Math.sin(t * 50 + i)); const c = P[1].a.card.position; I[0].g.position.set(c.x - .78, c.y + 2.0, 1.62); } });
}
