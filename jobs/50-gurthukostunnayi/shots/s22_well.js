// Rain at the old well. The place where his friend should be is empty
import { Wd, cam2, chappals, kiteP, rainFall, show, village, well } from './nst.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'rain', g: 'wet', d: { c: '120,138,150', a: .7, dust: '#c9d8e0', n: 0 } }); const wl = well(1.75); wl.position.set(0, 0, -1.3); scene.add(wl); const rn = rainFall(scene, 480, [0, 2], 9); const ch = chappals(.72); ch.rotation.x = -Math.PI / 2; ch.rotation.z = .2; ch.position.set(-.55, .05, 1.35); scene.add(ch); const kt = kiteP(1.15); kt.rotation.set(-.15, 0, .5); kt.position.set(1.75, 2.35, -.95); scene.add(kt);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.5, 5.4, 9.6], [0, 1.9, -.6], [0, 4.1, 7.6], [0, 1.3, -.2]), f: t => { rn(t); kt.rotation.z = .5 + Math.sin(t * 2.4) * .07; } });
}
