// Close: only his sandals and his kite are left
import { M, THREE, Wd, cam2, chappals, kiteP, mesh, rainFall, show, village, well } from './nst.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'rain', g: 'wet', d: { c: '120,138,150', a: .7, dust: '#c9d8e0', n: 0 } }); const wl = well(1.75); wl.position.set(0, 0, -2.0); scene.add(wl); const rn = rainFall(scene, 360, [0, 1.6], 6); const pd = mesh(new THREE.CircleGeometry(1.35, 48), M('#8fa3ae', { roughness: .08, metalness: .4 }), .1, .015, 1.5); pd.rotation.x = -Math.PI / 2; pd.scale.y = .62; scene.add(pd); const ch = chappals(.95); ch.rotation.x = -Math.PI / 2; ch.rotation.z = .2; ch.position.set(-.5, .05, 1.5); scene.add(ch); const kt = kiteP(.95); kt.rotation.set(-Math.PI / 2, 0, -.7); kt.position.set(.72, .07, 1.25); scene.add(kt);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.3, 4.2, 5.9], [.05, .6, .6], [0, 3.3, 4.7], [0, .35, .9]), f: t => rn(t) });
}
