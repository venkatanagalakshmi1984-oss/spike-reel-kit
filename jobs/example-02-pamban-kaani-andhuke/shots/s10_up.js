// "Aidhu nimishaallo, aidhu anthasthula paiki!" the span glides up, the boat passes, everybody cheers
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ aoScale: .5 }), P = place(stage), cap = P.who('captain', -4.5, 1.02, 0, -Math.PI / 2, P.ship, { legs: false }), fl = [1, 2, 3, 4, 5].map(i => { const b = S.board(String(i), { w: 1.25, bg: '#1b9c4b', size: 420 }); b.position.set(4.9, RAIL + .3 + i * 1.6 - .8, Z1 + 1.1); b.rotation.y = .5; stage.scene.add(b); return b; });
  const crowd = [['chinnu', 7.7, -7.7, .35], ['amma', 9.3, -8.2, -.1], ['tatayya', 10.9, -7.9, -.3]].map(([n, x, z, r]) => P.who(n, x, GY, z, r));
  return shot(stage, dur, { P, cam: [[0, [14.4, 3.9, 2.6], [5.0, 6.0, -18], 57], [dur, [13.9, 3.7, 1.6], [5.0, 6.2, -18], 57]], tick: t => { const l = 8 * ez(t / 1.9); P.bridge({ mode: 'full', lift: l }); fl.forEach((b, i) => { const q = l - (i + .6) * 1.6 + .8; b.visible = q > 0; b.scale.setScalar(Math.max(.01, back(q / .9))); }); P.sail(lerp(-9, 9, clamp((t - .7) / 2.6)), t); cap.pose(t > 1.5 ? POSE.salute(t) : POSE.wave(t), { face: 'happy' }); crowd.forEach((p, i) => p.pose(i === 1 ? POSE.clap(t) : POSE.cheer(t + i * .17), { face: 'happy', blink: blink(t, i) })); P.fly(0, 3 + t * 2, 15.5, -14, 1.5, t); P.fly(1, 1 + t * 2, 16.3, -16, 1.5, t + 1); } });
}
