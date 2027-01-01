// The first touring cinema they saw: the big striped tent at dusk
import { THREE, Wd, bulbs, cam2, crowd, show, talkies, village } from './nst.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'dusk', g: 'sand', huts: false, d: { c: '255,200,170', a: .5 } }); stage.hemi.intensity = 1.3; const tk = talkies(); tk.scale.setScalar(.92); tk.position.set(0, 0, -6); scene.add(tk); const W = [], N = 11; for (let i = 0; i < N; i++) { const u = i / (N - 1); W.push([-3.6 + u * 7.2, 6.1 - Math.sin(u * Math.PI) * .9, -.6]); W.push([-4.4 + u * 8.8, 4.3 - Math.sin(u * Math.PI) * .5, -1.3]); } const bl = bulbs(scene, W); for (const x of [-2, 2]) { const l = new THREE.PointLight('#ffb85a', 18, 10, 1.5); l.position.set(x, 3.6, -.2); scene.add(l); } const cr = await crowd(stage, 4, { cx: 0, cz: -1.2, w: 7.4, rows: 1, happy: true });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.3, 5.2, 11.5], [0, 3.9, -2], [0, 2.7, 9.2], [0, 2.95, -2], 46), who: [['raju', -.75, 2.3, 'happy up grin UP', { z: 1.9, bob: .22, f: 10 }], ['gopi', .75, 2.25, 'wide up open UP', { z: 1.7, bob: .22, f: 11 }]], f: t => { bl(t); cr.tick(t, .08); } });
}
