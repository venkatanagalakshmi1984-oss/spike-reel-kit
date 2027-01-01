// Oho! He juggles tomatoes, brinjals and chillies
import { GROOVE, Wd, cam2, market, show, veg } from './mk.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, {}); const V = ['tomato', 'brinjal', 'chilli', 'onion', 'carrot'].map(k => { const v = veg(k, .62, 'happy', 'up'); scene.add(v); return v; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 1.5, 6.6], [0, 2.5, 0], [-.1, 1.4, 6.0], [0, 2.6, 0], 50), who: [['mestri', 0, 2.6, GROOVE('happy up grin', dur, 8.38, 'CATCH l:dance1', 'CATCH l:dance2'), { z: .9, bob: .08, f: 10.5 }]], f: t => V.forEach((v, i) => { const u = (t * .85 + i / 5) % 1, a = Math.PI * (1 - u); v.position.set(Math.cos(a) * .92, 1.75 + Math.sin(a) * 2.5, 1.3); v.rotation.z = -t * 5 - i; }) });
}
