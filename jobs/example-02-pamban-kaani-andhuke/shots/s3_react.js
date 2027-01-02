// the builder and the boy see it
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), me = P.who('mestri', 6.0, GY, -5.6, .25), ch = P.who('chinnu', 7.35, GY, -5.1, -.05); P.who('captain', -4.5, 1.02, 0, -Math.PI / 2, P.ship, { legs: false }).pose(POSE.despair(0), { face: 'shock' });
  return shot(stage, dur, { P, cam: [[0, [8.5, 3.0, .6], [5.5, 2.75, -10], 47], [dur, [8.2, 2.95, -.2], [5.6, 2.7, -10], 47]], tick: t => { P.bridge({}); P.sail(-1.5, t); me.pose(blend(POSE.hips(t), POSE.despair(t), (t - .1) * 6), { face: t < .15 ? 'calm' : 'shock', gaze: [0, .1] }); ch.pose(blend(POSE.idle(t), { ...POSE.point(t, .15), head: [-.3, 0, 0] }, t * 5), { face: 'worry', gaze: [-.7, .2] }); P.fly(0, 2 + t * 2, 9 + t, -14, 1.4, t); } });
}
