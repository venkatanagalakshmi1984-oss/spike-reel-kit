// Rain at the old well. The place where his friend should be is empty
import { M, THREE, Wd, cam2, chappals, kiteP, mesh, rainFall, show, village, well } from './nst.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'rain', g: 'wet', d: { c: '120,138,150', a: .7, dust: '#c9d8e0', n: 0 } }); const wl = well(1.75); wl.position.set(0, 0, -1.3); scene.add(wl); const rn = rainFall(scene, 480, [0, 2], 9); const ch = chappals(.72); ch.rotation.x = -Math.PI / 2; ch.rotation.z = .2; ch.position.set(-.5, .05, 1.5); scene.add(ch); const pd = mesh(new THREE.CircleGeometry(1.35, 48), M('#8fa3ae', { roughness: .08, metalness: .4 }), .1, .015, 1.5); pd.rotation.x = -Math.PI / 2; pd.scale.y = .62; scene.add(pd); const kt = kiteP(.95); kt.rotation.set(-Math.PI / 2, 0, -.7); kt.position.set(.72, .07, 1.25); scene.add(kt);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.5, 5.4, 9.6], [0, 1.9, -.6], [0, 4.1, 7.6], [0, 1.3, -.2]), f: t => rn(t) });
}
