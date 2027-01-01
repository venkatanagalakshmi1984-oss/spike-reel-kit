// When the layer reaches the pipe: danger!
import { Wd, art, boom, bunkW, ez, look, pk, sayT, tagT } from './fuel.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.90
  return art(stage, dur, { fg: (g, t) => { look(g, 360, 1040, 2.0, () => { bunkW(g, t, { lv: .95, mx: 72 + 44 * ez((t - 0.70) / 1.1), suck: t > 1.70 ? '#3fb6b0' : '#ffb31a' }); tagT(g, 'పైపు', 490, 960, 322, 1000, '#fff', pk(t, 0.74), 40); }); if (t > 1.90 && Math.floor(t * 7) % 2) { g.fillStyle = 'rgba(255,30,30,.22)'; g.fillRect(0, 0, 1080, 1920); } }, items: [sayT('పొర పైపు దాకా వస్తే...', 0, 5.5, 0.10, '#2f7fd0', { hide: 1.86 }), sayT('ప్రమాదం!', 0, 5.5, 1.90, '#e01b1b', { pulse: [.05, 14] })], shake: [1.95] });
}
