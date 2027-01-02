// "Andhuke, rendu vaipulaa..." the first counterweight lands
import { Wd, S, POSE, hold, blend, blink, place, shot, RAIL, GY, Z1, Z2, ZM } from './set.js';
const { V, clamp, lerp, ez, back, bounce } = S;
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), hit = .75, d = S.puffs(14, { color: '#ffffff', size: .5 }); stage.scene.add(d); d.position.set(.6, 13.4, -11.4);
  const me = P.who('mestri', 2.1, 4.93, -4.2, 2.9), ch = P.who('chinnu', .9, 4.93, -3.6, 2.9);
  return shot(stage, dur, { P, cam: [[0, [7.6, 7.6, 4.2], [1, 10.2, -12], 53], [dur, [7.1, 7.7, 3.2], [.9, 10.3, -12], 53]], shake: [[hit, .32]], tick: t => { const k = clamp((t - hit + .4) / .4), a = t - hit; P.bridge({ mode: 'full', drop: [k * k, 0], sag: a > 0 ? -.5 * Math.exp(-a * 4) * Math.cos(a * 14) : 0 }); d.burst(a, { out: 4, up: 1.5 }); me.pose(blend(POSE.hips(t), POSE.cheer(t), (t - 1) * 5), { face: 'happy' }); ch.pose(POSE.cheer(t + .2), { face: 'happy' }); } });
}
