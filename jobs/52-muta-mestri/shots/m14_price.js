// But man raises the price again and again
import { BT2, Wd, arrow2, cam2, cyl, flat, market, priceBoard, show, sign } from './mk.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, { sign: false }); const pb = priceBoard(2.15); scene.add(pb); scene.add(cyl(.06, 2.2, '#6b4524', -.05, 1.1, .2)); const ar = arrow2(.8, '#ff3b30'); ar.rotation.z = Math.PI / 2; scene.add(ar);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.1, 2.6, 8.4], [0, 2.3, 0], [0, 2.5, 7.7], [0, 2.3, 0]), who: [['seller', -1.0, 2.75, [[0, 'dot smug - point'], [BT2, 'happy smug - point'], [BT2 * 2, 'dot smug - point'], [BT2 * 3, 'happy smug - point']], { z: 1.1, bob: .05, f: 10.5 }], ['buyer', 1.05, 2.5, [[0, 'dot up flat'], [BT2, 'wide worried flat'], [BT2 * 2, 'shock worried open'], [BT2 * 3, 'shock worried open f:hold']], { z: 1.1, bob: .03, f: 10 }]], shake: [[BT2, .04], [BT2 * 2, .06], [BT2 * 3, .08]], f: t => { const k = Math.floor(t / BT2); pb.userData.set([[10, 20, 15], [40, 50, 45], [90, 110, 95], [200, 250, 220]][Math.min(3, k)], k > 0); const u = t / BT2 - k; pb.position.set(-.05, 3.15, .3); pb.scale.setScalar(1 + .1 * Math.exp(-u * 7) * (k > 0 ? 1 : 0)); ar.visible = k > 0; ar.position.set(1.25, 3.3 + u * .5, .8); } });
}
