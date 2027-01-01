// She stands on his feet and they dance
import { BD, Wd, cam2, note, puddle, rainFall, show, wetWorld } from './dd.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 340, [0, 0], 9); const P = [[-.9, 2.0, 1.6], [.9, 2.0, 1.6]].map(p => puddle(scene, ...p)); const N = [0, 1, 2, 3].map(i => { const n = note(.42, ['#ffd23c', '#ff7fa0', '#8dff9a', '#7fd0ff'][i]); scene.add(n); return n; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.5, 2.1, 7.4], [0, 1.9, 0], [-.4, 2.0, 6.7], [0, 1.85, 0]), who: [['nanna', 0, 2.9, 'happy up smile OPEN m:blush', { z: .9, bob: .001 }], ['chinni', 0, 1.75, 'happy up grin OPEN m:tooth', { z: 1.2, y: .12, bob: .001 }]], f: (t, { A }) => { rn(t); P.forEach(p => p(t)); const s = Math.sin((t + 26.77 - .095) / BD * Math.PI); A.forEach((a, i) => { a.card.position.x = s * .2; a.card.position.y = (i ? .12 : 0) + Math.abs(s) * .07; a.a.tilt = -s * .11 || .0001; }); N.forEach((n, i) => { const u = (t * .7 + i / 4) % 1; n.position.set((i % 2 ? 1 : -1) * (.95 + u * .25), 1.6 + u * 2.3, 1.1); n.scale.setScalar(Math.max(.001, Math.sin(u * Math.PI))); }); } });
}
