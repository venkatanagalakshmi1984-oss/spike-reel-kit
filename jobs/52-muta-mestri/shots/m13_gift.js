// The sun and the earth give the vegetables for free
import { BT2, Wd, box, cam2, clamp01, flow, show, sunny, veg, village, vy } from './mk.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'after', g: 'grass', huts: false, d: { a: .3, n: 22 } }); for (let i = 0; i < 4; i++) scene.add(box(8, .22, .8, '#8f6238', 0, .08, 1.9 - i * 1.5, { roughness: 1 })); const K = [['tomato', -1.15, 1.9, .9], ['carrot', .0, 1.9, .9], ['brinjal', 1.15, 1.9, .95], ['pumpkin', -.6, .4, .85], ['chilli', .6, .4, .85]], V = K.map(([k, x, z, w]) => { const v = veg(k, w, 'happy', 'up'); v.position.set(x, -2, z); scene.add(v); return v; }); const fl = flow(scene, 46, '#fff0a0', .035, 1.6);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.7, 9.2], [0, 2.6, 0], [0, 2.3, 8.0], [0, 2.3, 0]), items: [{ o: sunny(2.3, 'happy'), at: [0, 5.0, -2], spin: .0, pulse: [.03, 10.5] }], f: t => { V.forEach((v, i) => { const u = clamp01((t - .15 - i * .22) / .35), e = u < 1 ? u * u * (3 - 2 * u) : 1; v.position.y = -1.6 + (vy(K[i][3], .15) + 1.6) * e + (u >= 1 ? Math.abs(Math.sin(t / BT2 * Math.PI)) * .1 : 0); v.visible = u > 0; }); fl(t, 1, [0, 4.6, -1], [0, .4, 1.6], 0, 3.2, .7); } });
}
