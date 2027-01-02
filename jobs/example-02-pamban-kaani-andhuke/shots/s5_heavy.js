// "Kaani aa mukka baruvu... aaru vandhala aravai tannulu!"
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), b = S.board('660 టన్నులు!', { w: 7.4, size: 210 }), L = S.puffs(18, { color: '#f3ead6', size: .7 }), dn = 2.05; b.rotation.y = Math.PI / 2; b.position.set(3.35, 1.9, 1.6); P.lift.add(b); L.position.set(.6, 4.2, Z1); stage.scene.add(L);
  return shot(stage, dur, { P, cam: [[0, [24, 8.2, -11.5], [.6, 6.6, -21.2], 50], [dur, [20.5, 7.5, -13], [.6, 6.3, -21.3], 50]], shake: [[1.22, .12], [dn, .35]], tick: t => {
    const up = .55 * ez((t - .35) / 1.2), y = t < dn - .12 ? up + Math.sin(t * 55) * .03 * up : up * (1 - bounce((t - dn + .12) / .3)); P.bridge({ mode: 'tower', lift: y, tilt: t < dn ? Math.sin(t * 47) * .004 : 0 }); P.sail(-10.5, t); const q = back((t - 1.05) / .32); b.visible = t > 1.05; b.scale.setScalar(Math.max(.01, q)); L.burst(t - dn, { out: 5, up: 2.5 }); P.fly(0, 3, 12.5 + Math.sin(t) * .3, -19 + t, .6, t);
  } });
}
