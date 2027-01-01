// Oho! The vegetables dance in a row
import { Wd, bt, cam2, market, show, sign, veg, vy } from './mk.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, { sign: false }); const K = [['tomato', 1.0], ['brinjal', 1.05], ['onion', 1.0]], V = K.map(([k, w], i) => { const v = veg(k, w, 'happy', 'dance'); v.position.x = (i - 1) * 1.12; v.position.z = 1.1; scene.add(v); return v; }); const K2 = [['carrot', .95], ['chilli', .95], ['pumpkin', 1.0], ['gourd', .95]], V2 = K2.map(([k, w], i) => { const v = veg(k, w, 'happy', 'dance'); v.position.x = (i - 1.5) * 1.1; v.position.z = -.5; scene.add(v); return v; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.3, 2.2, 8.2], [0, 1.35, 0], [-.3, 1.8, 7.2], [0, 1.3, 0]), f: t => { const [k, u] = bt(t, 14.36); V.forEach((v, i) => { v.userData.beat((k + i) % 2); v.position.y = vy(K[i][1]) + Math.sin(u * Math.PI) * .22; v.rotation.z = ((k + i) % 2 ? .1 : -.1); }); V2.forEach((v, i) => { v.userData.beat((k + i + 1) % 2); v.position.y = vy(K2[i][1]) + .12 + Math.sin(u * Math.PI) * .22; v.rotation.z = ((k + i) % 2 ? -.1 : .1); }); } });
}
