// When they finally met, do you know the difference?
import { Wd, art, boom, ez, lerp, line, look, personD, sayT, seaW } from './utrain.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.73 pop 2.13
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 1100, 1.5, () => { seaW(g, t, { tun: 1, x1: 430 }); g.save(); g.translate(1080, 36); g.scale(-1, 1); seaT2(g); g.restore(); function seaT2(g) { const y = 1110, x0 = -900, x1 = 430; g.fillStyle = '#2b2622'; g.fillRect(x0, y - 120, x1 - x0, 240); for (const s of [-1, 1]) { line(g, [[x0, y + s * 120], [x1, y + s * 120]], INK, 44); line(g, [[x0, y + s * 120], [x1, y + s * 120]], '#b9c2ca', 26); } } g.fillStyle = '#2b2622'; g.fillRect(420, 1020, 240, 200); const k = ez((t - 0.33) / .5); personD(g, lerp(250, 470, k), 1214, 190, 'guy', 'h', 'hold', { body: '#ff8a1a' }); g.save(); g.translate(lerp(830, 610, k), 0); g.scale(-1, 1); personD(g, 0, 1214, 190, 'guy', 'h', 'hold', { body: '#2f7fd0' }); g.restore(); }, 800); }, items: [sayT('చివరికి కలిశారు!', 0, 5.5, 0.33, '#1f9d4d', { hide: 1.73 }), sayT('తేడా ఎంతో తెలుసా?', 0, 5.5, 1.77, '#8338ec')], shake: [0.78] });
}
