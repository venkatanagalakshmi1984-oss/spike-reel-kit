// Mango padindi, BOMB BOMB: a mango falls on the small thief's head, both run away screaming.
import { Wd, boom, dust, flat, hopA, jumpY, mango, mk, orchard, play, run, say, squash, tree } from './mango.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  /* night: true */ const tr = tree(scene, { x: .5, s: .9, z: -1.9, night: true }), du = dust(scene, 14, '#aab4d8'); const m = mango(.78, 'happy');
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.2, 3.1, 10.0], [.1, 2.65, 0]], [dur, [-.1, 2.9, 9.4], [0, 2.5, 0]]],
    toons: [{ who: 'pedda', h: 2.9, z: 1.4, legs: t => t > 1.50 ? 'run' : '', looks: { a: ['- - flat SNEAK', mk('left')], b: ['- - shout FLAIL1 +sweat', mk('wide')], c: ['- - open FLAIL2 +sweat', mk('wide')] }, seq: [[0, 'a'], [1.25, 'b/c']], pos: t => [t > 1.50 ? -1.1 - 3.6 * (t - 1.50) : -1.1, t > 1.50 ? hopA(t, 14, .2) : jumpY(t, 1.25, 1.50, .5), t > 1.50 ? .18 : 0, t > 1.50 ? -1 : 1, 1] },
      { who: 'chinna', h: 2.5, z: 1.6, legs: t => t > 1.65 ? 'run' : '', looks: { a: ['- - wavy PRAY', mk('up')], b: ['- - shout FLAIL2 +sweat', mk('wide')], c: ['- - open FLAIL1 +sweat', mk('wide')] }, seq: [[0, 'a'], [0.90, 'b/c']], pos: t => { const r = t > 1.65, [a, b] = squash(t, 0.85, .45, .4); return [r ? .7 - 4.6 * (t - 1.65) : .7, r ? hopA(t, 15, .22) : 0, r ? .2 : 0, r ? -1 : a, r ? 1 : b]; } }],
    items: [{ o: m, at: [.7, 4.9, 1.7] }, { o: boom('TOK!', 1.5), at: [1.35, 3.1, 1.9], pop: 0.85, hide: 1.40 }, say('HA HA!', .95, 1.75, 2.30, '#ffd23c', { w: 1.5 })],
    shake: [[0.85, .05], [1.30, .05]], f: (t, { I, P }) => { tr.sway(t); tr.fruit[2].visible = false; const g = I[0].g; const a = 0.55, b = 0.85; if (t < a) g.position.set(.7 + .03 * Math.sin(t * 40), 4.6, 1.75); else if (t < b) g.position.y = 4.6 - 2.5 * ((t - a) / (b - a)) ** 2; else { const q = t - b; g.position.set(.7 + Math.min(.55, q * .9), Math.max(.46 + (t > 2.30 ? hopA(t, 13, .2) : 0), 2.1 + 2.4 * q - 9 * q * q), 1.75); g.rotation.z = -Math.min(q, .6) * 10.47; } const r = t > 1.50; du(t, P[1].a.card.position.x, 0, 1.6, 1, r); } });
}
