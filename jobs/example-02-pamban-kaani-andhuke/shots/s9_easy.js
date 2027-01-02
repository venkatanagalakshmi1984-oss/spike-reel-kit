// "Ippudu chinna motor chaalu!" one hand is enough
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
import { motorSet } from './motor.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), M = motorSet(P); M.me.g.position.set(.9, 4.93, -7.9); M.me.g.rotation.y = 2.55; M.ch.g.position.set(1.95, 4.96, -7.35); M.ch.g.rotation.y = 2.5; M.smoke.visible = false; const cup = S.cyl(.055, .042, .1, S.std({ color: '#f7f2e4' })); stage.scene.add(cup);
  return shot(stage, dur, { P, cam: [[0, [6, 6.45, -12.5], [1, 5.7, -7.9], 46], [dur, [5.4, 6.4, -11.9], [.95, 5.75, -7.95], 45]], tick: t => { P.bridge({ mode: 'full', lift: t * 1.6 }); M.spin.rotation.x = t * 16; M.motor.position.y = 5.28 + Math.abs(Math.sin(t * 40)) * .012; const p = (t * 1.6) % 1, h = V(.66, 6.6 - .42 * (p < .7 ? ez(p / .7) : 1 - ez((p - .7) / .3)), -8.3), c = V(1.27, 6.0 + .2 * ez((t - .9) * 3), -8.12);
    M.me.pose(hold(POSE.idle(t), h, c, { grip: 1 }), { face: t > 1 ? 'smile' : 'happy', blink: blink(t) }); cup.position.copy(c).add(V(0, .05, -.05)); M.ch.pose(POSE.cheer(t), { face: 'happy', gaze: [0, .6] }); S.setBar(M.rope, h.clone().add(V(0, -.1, 0)), M.top); } });
}
