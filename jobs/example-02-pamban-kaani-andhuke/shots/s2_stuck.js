// "Kaani oda vasthe... kindha nunchi velladaaniki, dhaare ledhu!" The mast hits the bridge.
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), cap = P.who('captain', -4.5, 1.02, 0, -Math.PI / 2, P.ship, { legs: false }), hit = 1.25, d = S.puffs(10, { color: '#fff3c4', size: .3 }); stage.scene.add(d); d.position.set(-1.7, 4.6, ZM);
  return shot(stage, dur, { P, cam: [[0, [11.6, 3.5, -19.6], [0, 4, -22.7], 47], [hit - .1, [10.2, 3.5, -20.4], [.6, 3.7, -22.6], 47], [hit + .45, [8.3, 3.55, -20.9], [1.6, 3.1, -22.5], 47], [dur, [7.9, 3.55, -21], [1.8, 3.1, -22.5], 46]], shake: [[hit, .3]], tick: t => {
    P.bridge({}); const k = clamp(t / hit), a = t - hit; P.sail(a < 0 ? lerp(-15, -1.5, k) : -1.5 - .9 * Math.exp(-a * 3) * Math.sin(a * 9), t, ZM, a > 0 ? -.1 * Math.exp(-a * 2.2) * Math.cos(a * 11) : 0); d.burst(a, { out: 2.4, up: 2 });
    const up = clamp((t - .75) * 6); cap.pose(a > .05 ? POSE.despair(t) : blend(POSE.wave(t), POSE.brace(t), up), { face: t < .8 ? 'happy' : a > 0 ? 'shock' : 'shock', gaze: [0, t > .75 ? .9 : 0], blink: t < .7 ? blink(t) : 0 });
    for (let i = 0; i < 4; i++) { const e = Math.max(0, a) * 5; P.fly(i, -2 + i * 1.1 + e * (i - 1.5) * .8, 5.35 + (i === 2 ? .9 : .8) + e * (1 + i * .2), ZM - 2 + i * 1.5 + e * .3, 1.2 + i * .5, a > 0 ? t : .2, a > 0 ? 22 : 0); }
  } });
}
