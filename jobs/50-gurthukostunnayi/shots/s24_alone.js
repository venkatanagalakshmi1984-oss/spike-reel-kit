// He cries alone; his friend beside him fades away
import { M, THREE, Wd, cam2, clamp01, glow, mesh, pale, rainFall, show, sitY, village } from './nst.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'rain', g: 'wet', d: { c: '120,138,150', a: .7, dust: '#ffe9b0', n: 16 } }); const rn = rainFall(scene, 420, [0, 2], 8); const lg = mesh(new THREE.CylinderGeometry(.34, .38, 4.4, 24), M('#6b4a30', { roughness: 1 }), 0, .36, .4); lg.rotation.z = Math.PI / 2; scene.add(lg); const gg = glow(3.4, '255,226,160', .7); gg.position.set(.78, 1.5, .3); scene.add(gg);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.1, 7.6], [0, 1.65, 0], [-.35, 1.85, 5.7], [-.35, 1.5, 0]), who: [['raju', -.78, 2.45, [[0, 'half worried frown f:knee l:hang m:tears'], [1.17, 'half worried wavy l:hang m:tears f:rub']], { z: .95, y: sitY(2.45, .68, 345), bob: .03, f: 9 }], ['gopi', .78, 2.4, 'happy up smile wave l:hang', { z: .9, y: sitY(2.4, .68, 345), bob: .01, f: 3 }]], f: (t, { A }) => { rn(t); const k = 1 - Wd.ease(clamp01((t - .35) / 1.35)); pale(A[1].a, k * .95); A[1].card.visible = k > .01; gg.material.opacity = k * .7; } });
}
