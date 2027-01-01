// They dance around the fire
import { JIVE, Wd, bonfire, cam2, clouds, gb, moon, show, village } from './gg.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'moon', g: 'mud', clouds: false, d: { c: '255,150,60', a: .26, n: 10 } }); const fr = bonfire(scene, 0, 0, .95); const W = ['ravi', 'sita', 'malli', 'raju', 'gopi'];
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.9, 4.8, 9.6], [0, 1.5, 0], [.9, 4.2, 9.0], [0, 1.5, 0]), who: W.map((w, i) => [w, 0, [2.3, 1.8, 2.15, 1.9, 1.9][i], JIVE('happy up grin', dur, 13.97, w === 'malli' || w === 'sita' ? 'UP' : 'D1 ' + (w === 'ravi' ? 'l:dance1' : ''), w === 'malli' || w === 'sita' ? 'OPEN' : 'D2 ' + (w === 'ravi' ? 'l:dance2' : ''), i), { z: 0, bob: .001 }]), f: (t, { A }) => { fr(t); const [k, u] = gb(t, 13.97); A.forEach((a, i) => { const an = i / 5 * 6.283 + t * 1.15 + .5; a.card.position.set(Math.cos(an) * 1.75, Math.sin(u * Math.PI) * .2, .2 + Math.sin(an) * 1.9); a.a.tilt = ((k + i) % 2 ? .09 : -.09); }); } });
}
