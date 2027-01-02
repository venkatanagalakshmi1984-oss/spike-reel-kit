// "Motor ki kadhaladhu!" The rope wins.
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
import { motorSet } from './motor.js';
export async function build({ dur = 2 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), M = motorSet(P), go = 1.35;
  return shot(stage, dur, { P, cam: [[0, [6.1, 6.5, -12.6], [.8, 5.7, -7.9], 47], [go, [5.7, 6.45, -12.1], [.8, 5.7, -7.9], 47], [dur, [5.9, 6.7, -12.3], [.85, 7.3, -8], 50]], shake: [[go, .16]], tick: t => {
    P.bridge({ mode: 'tower' }); const a = Math.max(0, t - go), fly = 3.4 * ez(a / .55), sl = -.35 * ez(t / go); M.me.g.position.set(.9, 4.93 + fly, -7.6 + sl); M.ch.g.position.set(.95, 4.93 + fly * .8 , -6.55 + sl); M.motor.position.y = 5.28 + Math.abs(Math.sin(t * 60)) * .05; M.motor.rotation.z = Math.sin(t * 70) * .03; M.spin.rotation.x = Math.sin(t * 30) * .3; M.smoke.smoke(t + 1, { rise: 2, spread: .35, grow: 1.7 });
    const h = V(.9, M.me.g.position.y + 1.22, M.me.g.position.z - .36), q = V(.95, M.me.g.position.y + .95, M.me.g.position.z + .42); M.me.pose(hold({ ...POSE.pull(t, a ? 0 : 1), ...(a ? { FL: [.14, .1 + Math.sin(t * 20) * .1, .1], FR: [-.14, .1 - Math.sin(t * 20) * .1, .05], lean: -.1 } : {}) }, h.clone().add(V(0, .1, -.05)), h, { grip: 1 }), { face: a ? 'shock' : 'strain' });
    M.ch.pose(hold({ ...POSE.pull(t + .3, a ? 0 : 1), ...(a ? { lean: .1, FL: [.1, .1, -.3], FR: [-.1, .2, -.35] } : {}) }, q.clone().add(V(-.14, 0, 0)), q.clone().add(V(.14, 0, 0)), { grip: 1 }), { face: a ? 'shout' : 'strain' }); S.setBar(M.rope, h, M.top);
  } });
}
