// "...anthe baruvu katti, velaadadheesthaaru." the second one lands and the span balances
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), hit = .55, wow = [['amma', 6.4, -7.4, 2.7], ['tatayya', 8.2, -7.8, 2.5], ['babai', 10, -7.2, 2.4]].map(([n, x, z, r]) => P.who(n, x, GY, z, r));
  return shot(stage, dur, { P, cam: [[0, [28.5, 10.5, 9], [.9, 9, -20.4], 54], [dur, [26.5, 10, 7.6], [.9, 9, -20.4], 54]], shake: [[hit, .25]], tick: t => { const k = clamp((t - hit + .4) / .4), a = Math.max(0, t - hit), l = a ? .9 * back(a / .5) + Math.sin(a * 5) * .25 * Math.exp(-a) : 0; P.bridge({ mode: 'full', drop: [1, k * k], lift: l }); P.sail(-11, t); wow.forEach((p, i) => p.pose(a > .2 ? POSE.clap(t + i * .1) : POSE.idle(t), { face: a > .2 ? 'happy' : 'smile' })); } });
}
