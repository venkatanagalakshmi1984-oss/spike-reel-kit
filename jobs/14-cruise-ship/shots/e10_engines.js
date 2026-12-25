// Pedda enginelu indhanam tankulu anni adugunaa pedataaru: cut-open ship; engine and fuel tank sit right at the bottom.
import { Wd, clamp01, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 3.75); const s = front(3.0, 'happy', { cut: true });
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 9], items: [{ o: s, at: [0, 3.9, 0], bob: [.04, 3] }, say('ALL AT THE BOTTOM', 0, 6.1, 2.10, '#ffd23c')], shake: [0.40, 1.40], f: t => { w(t); s.userData.parts.forEach((p, i) => { const u = clamp01((t - [0.15, 1.20][i]) / .25); p.visible = u > 0; p.position.y = 3.0 * -.42 + (1 - u * u) * 2.5; }); } });
}
