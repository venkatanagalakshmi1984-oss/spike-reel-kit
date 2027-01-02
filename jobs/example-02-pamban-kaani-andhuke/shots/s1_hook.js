// "Meeru samudram meeda, oka railu vanthena kadathaaru!" The bridge drops into place piece by piece, then the train rushes over it.
import { Wd, S, POSE, blend, blink, place, shot, RAIL, GY } from './set.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage(), P = place(stage), tr = S.train(4); stage.scene.add(tr);
  const me = P.who('mestri', 5.7, GY, 3.6, .45), ch = P.who('chinnu', 7.2, GY, 4.1, .1); const sp = Array.from({ length: 6 }, () => { const g = S.puffs(12, { color: '#eafaff', size: .55, opacity: .9 }); stage.scene.add(g); return g; });
  const at = P.spans.map((_, i) => i < 4 ? -9 : .12 + (i - 4) * .12), z = P.spans.map(g => g.position.z);
  return shot(stage, dur, { P, cam: [[0, [9.1, 3.5, 11.9], [4.3, 3.6, -4], 47], [1.6, [8.6, 3.3, 10.9], [4.0, 3.7, -4], 47], [dur, [8.3, 3.15, 10.5], [4.1, 3.6, -4], 47]], shake: [[.42, .1], [1.9, .07]], tick: t => {
    P.bridge({}); P.spans.forEach((g, i) => { const k = S.clamp((t - at[i]) / .42); g.position.y = S.lerp(26, RAIL, S.bounce(k)); g.visible = k > 0; }); sp.forEach((g, i) => { g.position.set(0, .2, z[4 + i]); g.burst(t - at[4 + i] - .16, { out: 3.4, up: 5 }); });
    tr.position.set(0, RAIL + .08, S.lerp(30, -120, S.clamp((t - 1.75) / 2.6))); tr.visible = t > 1.7;
    me.pose(blend(POSE.point(t, .2), POSE.cheer(t), S.clamp((t - 1.7) * 4)), { face: t > 1.6 ? 'happy' : 'smile', blink: blink(t), gaze: [t < 1.6 ? -.3 : 0, 0] }); ch.pose(t > .5 ? POSE.clap(t) : POSE.idle(t), { face: t > .4 ? 'happy' : 'shock', blink: blink(t, 2), gaze: [-.4, .3] });
    P.fly(0, 4 - t * 1.3, 7.8 + Math.sin(t * 2) * .3, -4 - t, -1.2, t); P.fly(1, 1 - t * 1.6, 9.2, -8 - t, -1.2, t, 8);
  } });
}
