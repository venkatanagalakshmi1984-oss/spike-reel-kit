// He opens an old tin trunk and golden light comes out
import { THREE, Wd, box, cam2, clamp01, flat, flatRoom, glow, show, trunk } from './nst.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
    // night: true
    flatRoom(stage); scene.add(box(4.6, 1.5, 1.7, '#7a4a2c', 0, .75, .1)); scene.add(box(4.8, .1, 1.9, '#9a6238', 0, 1.5, .1)); const tr = trunk(); tr.scale.setScalar(.85); tr.position.set(.15, 1.55, .25); scene.add(tr); const g = glow(4.6, '255,200,100', .9); g.position.set(.15, 2.2, .0); scene.add(g); const L = new THREE.PointLight('#ffc25a', 0, 8, 1.5); L.position.set(.15, 2.2, .3); scene.add(L);
    return show(stage, dur, { set: 'none', keys: cam2(dur, [.3, 3.5, 7.0], [.1, 3.05, 0], [.15, 3.2, 5.5], [.1, 2.95, 0]), who: [['hero', .15, 3.3, [[0, 'half flat flat'], [0.62, 'wide up flat'], [1.02, 'wide up smile']], { y: 1.25, z: -.95, bob: .012, f: 3 }]], f: t => { const k = Wd.ease(clamp01((t - 0.27) / .6)); tr.userData.lid.rotation.x = -1.95 * k; g.material.opacity = k * .8; g.scale.setScalar(1.4 + 2.2 * k); L.intensity = 2.6 * k; } });
}
