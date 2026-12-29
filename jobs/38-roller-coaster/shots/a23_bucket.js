// Sagam neella bucket vegangaa gundrangaa tippite neellu padavu: spin a half full bucket fast in a circle and the water does not fall.
import { Wd, bucketP, clamp01, line, parkS, pic, say, show } from './coaster.js';
export async function build({ dur = 4.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = bucketP(.95), R = pic(60, 400, .12, g => line(g, [[30, 0], [30, 400]], '#1c1612', 40)); R.scale.y = 2.05;
  return show(stage, dur, { set: st => parkS(st, { plain: 1 }), cam: [2.9, 9.9, 8.8], who: [['guy', 0, 2.5, [[0, 'happy smug - hips'], [1.30, 'happy up grin UP']], { z: .6, bob: .03 }]], items: [{ o: R, at: [0, 3.0, .75] }, { o: B, at: [0, 2.0, .9] }, say('HALF A BUCKET OF WATER', 0, 5.9, 0.30, '#2f7fd0', { hide: 1.36 }), say('SPIN IT FAST...', 0, 5.9, 1.40, '#8338ec', { hide: 3.20 }), say('NO WATER FALLS!', 0, 5.9, 3.26, '#1f9d4d')], f: (t, { I }) => { const s = Math.max(0, t - 1.30), a = -Math.PI / 2 + Math.min(s, .6) ** 2 / 1.2 * 9 + Math.max(0, s - .6) * 9, cx = 0, cy = 2.95, r = 1.55, k = clamp01(s / .4), x = cx + (1 - k) * 1.1 + r * Math.cos(a), y = cy + r * Math.sin(a) + (1 - k) * .9; I[1].g.position.set(x, y, .4); I[1].g.rotation.z = a + Math.PI / 2; I[0].g.visible = k >= .5; I[0].g.position.set(cx + .48 * r * Math.cos(a), cy + .48 * r * Math.sin(a), .35); I[0].g.rotation.z = a + Math.PI / 2; } });
}
