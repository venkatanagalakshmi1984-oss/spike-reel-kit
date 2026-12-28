// Oka biscuit Tiger friend ayipoyindi: one biscuit, and Tiger falls in love.
import { Wd, biscuit, breathe, heart, hopA, mk, orchard, play, squash, tiger, tree } from './mango.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  /* night: true */ const d = tiger(2.9, 'fierce'), H = [0, 1, 2, 3].map(() => { const h = heart(.6); h.visible = false; scene.add(h); return h; }), tr = tree(scene, { x: 1.6, z: -3.6, s: .85, night: true });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [-.1, 2.7, 9.6], [0, 2.15, 0]], [1.10, [0, 2.6, 9.2], [0, 2.1, 0]], [dur, [.15, 2.5, 8.3], [.05, 1.95, 0]]],
    toons: [{ who: 'pedda', h: 3.0, z: 1.3, looks: { a: ['- - wavy GIVE +sweat', mk('wide')], b: ['- - grin GIVE', mk('joy')] }, seq: [[0, 'a'], [1.20, 'b']], pos: t => [-1.25, t > 1.20 ? hopA(t, 8, .08) : 0, 0, 1, breathe(t, .015, 14)] }],
    items: [{ o: d, at: [.8, 1.12, 1.2] }, { o: biscuit(.62), at: [-.42, 1.62, 1.5], bob: [.03, 9], mv: [[0.85, 1.10, [.3, 1.45, 1.6]]], hide: 1.10 }],
    f: (t, { I }) => { tr.sway(t); d.userData.mood(t < 1.10 ? 'fierce' : t < 1.35 ? 'happy' : 'love'); d.userData.wag(t, t < 1.10 ? 3 : 12); const g = I[0].g; const [a, b] = squash(t, 1.10, .3, .5); g.scale.set(-a, b, 1); if (t > 1.35) g.position.y = 1.12 + hopA(t, 10, .16); H.forEach((h, i) => { const u = (t * .9 + i / 4) % 1; h.visible = t > 1.35; h.position.set(.45 + .4 * Math.sin(i * 2.3 + u * 4), 2.3 + u * 2.2, 1.7); h.scale.setScalar(.35 + u * .9); h.material.opacity = 1 - u * u; }); } });
}
