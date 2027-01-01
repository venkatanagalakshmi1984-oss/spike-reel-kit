// The bitter gourd sulks: nobody likes me
import { Wd, bt, cam2, clamp01, crownB, market, puffs, show, sign, veg, vy } from './mk.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, { sign: false }); const b = veg('bitter', 1.9, 'angry', 'hips'); scene.add(b); const V = [['tomato', -1.5, .85], ['carrot', 1.5, .85]].map(([k, x, w]) => { const v = veg(k, w, 'worry', 'up'); v.position.set(x, vy(w), -.3); scene.add(v); return v; }); const pf = puffs(scene, 6, '#9fdc7a', .5);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.2, 1.9, 8.0], [0, 1.6, 0], [.05, 1.8, 7.1], [0, 1.55, 0]), items: [{ o: crownB(.62), at: [0, 2.58, .9], sway: [.06, 5] }], f: t => { const [k, u] = bt(t, 9.57); b.position.set(0, vy(1.9) + (k % 2 ? 0 : Math.sin(u * Math.PI) * .1), .8); b.rotation.z = (k % 2 ? .07 : -.07); b.userData.mood(t < 1.2 ? 'angry' : 'sad'); V.forEach((v, i) => { v.position.x = (i ? 1.5 : -1.5) + (i ? 1 : -1) * clamp01(t / 1.5) * .25; }); pf.forEach((s, i) => { const q = (t * 1.1 + i / 6) % 1; s.position.set((i % 2 ? 1 : -1) * (.6 + q * .5), 2.0 + q * .7, 1); s.scale.setScalar(.2 + q * .3); s.material.opacity = (1 - q) * .8; }); } });
}
