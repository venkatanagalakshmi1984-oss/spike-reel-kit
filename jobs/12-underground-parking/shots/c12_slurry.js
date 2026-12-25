// Matti koolipokundaa andulo bentonite ane burada neellu postaaru: grey-brown mud water fills the trench and holds the soil.
import { G, Wd, arrow2, clamp01, faced, flow, ground, mug, sackPic, say, show, slot } from './park.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const T = slot(1.5, '#3b2413'), W = slot(1.5, '#9c8260', -.9); scene.add(T, W); T.userData.fill(0, .6, G); const f = flow(scene, 70, '#9c8260', .13, .1); const m = mug('happy', 1.1); m.position.set(0, 2.3, -.7); scene.add(m); const ar = [-1, 1].map(s => { const a = arrow2(.8, '#ff7a6b'); scene.add(a); return [a, s]; });
  return show(stage, dur, { set: 'none', cam: [3.3, 10.2, 9.0], items: [{ o: faced(sackPic('', 1.3, '#d8c6a4'), 'none', .1), at: [1.2, 5.4, -.3], rot: .9, sway: [.06, 8] }, say('BENTONITE', 0, 6.3, 1.50, '#ffd23c'), say('MUD WATER', 0, 3.6, 2.50, '#ffffff', { w: 2.2, z: 0 })], f: t => { const u = Wd.ease(clamp01((t - 0.70) / 2)); W.userData.fill(0, .6, .6 + 3.5 * u); f(t, u > 0 && u < 1 ? 1 : 0, [.7, 5.2, -.3], [.1, 1 + 3.2 * u, -.5], 0, .25, 2); m.visible = u > .75; ar.forEach(([a, s]) => { a.visible = t > 0.30; a.position.set(s * (1.55 + .12 * Math.sin(t * 8)), 2.0, -.5); a.scale.x = -s; }); } });
}
