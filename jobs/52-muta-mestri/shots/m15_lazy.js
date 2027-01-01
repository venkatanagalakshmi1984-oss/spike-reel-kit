// The idle man gets a feast
import { BT2, Wd, box, cam2, cot, fanP, feast, flat, market, show, sign, zP } from './mk.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, { sign: false }); const ct = cot(3.4, 1.5); ct.position.set(0, 0, .2); scene.add(ct); const ff = feast(1.95); ff.position.set(.1, 1.52, 1.35); scene.add(ff); scene.add(box(2.6, .12, 1, '#9a6238', .25, 1.2, 1.1)); for (const x of [-.8, 1.3]) scene.add(box(.12, 1.2, .12, '#7a4a2c', x, .6, 1.3)); const fa = fanP(.95); scene.add(fa); const zz = [0, 1].map(() => { const z = zP(.5); scene.add(z); return z; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.25, 2.8, 8.0], [.05, 2.2, 0], [.05, 2.6, 7.2], [.05, 2.2, 0]), who: [['rich', -.15, 3.0, [[0, 'half flat smile l:sit'], [BT2 * 1.5, 'happy up grin f:mouth l:sit'], [BT2 * 2.2, 'half flat smile l:sit'], [BT2 * 3, 'happy up grin f:mouth l:sit']], { z: .2, y: .5, bob: .015, f: 3 }], ['c3', 1.3, 2.35, 'half worried flat GIVEL', { z: -.6, bob: .03, f: 6 }]], f: t => { fa.position.set(.78, 2.75, -.3); fa.rotation.z = .5 + Math.sin(t * 9) * .22; zz.forEach((z, i) => { const u = (t * .6 + i * .5) % 1; z.position.set(-.75 - u * .35, 3.5 + u * .7, .6); z.scale.setScalar(.5 + u * .7); z.material.opacity = Math.sin(u * Math.PI); }); } });
}
