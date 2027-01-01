// If the pipe gets too deep, a pump lifts it up, and it slopes again.
import { MUD, Wd, arrT, art, boom, ez, lerp, pk, pumpT, rr, sayT, skyT, soilT, tagT, wpipeT } from './drain.js';
export async function build({ dur = 5.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.10 rush 2.30 boom 3.10 ding 4.50
  return art(stage, dur, { bg: g => { skyT(g, 420, '#5cb8f5', '#dff0fa'); soilT(g, -60, 420, 1140, 1920, '#a9713d', '#54351c', 6); rr(g, -60, 406, 1200, 40, 0, '#4a4f57', INK, 11); }, fg: (g, t) => { const u = t > 2.20, k = ez((t - 2.50) / .7), s = ez((t - 3.90) / .5); wpipeT(g, [[-60, 620], [470, 1080]], 92, MUD, t, 1); if (u) wpipeT(g, [[560, 1060], [560, lerp(1060, 560, k)]], 80, MUD, t, 1.6, .9); if (s > 0) wpipeT(g, [[560, 560], [lerp(560, 1140, s), lerp(560, 840, s)]], 92, MUD, t, 1); pumpT(g, 530, 1190, .9, u ? 'h' : 'z'); tagT(g, 'బాగా లోతు', 250, 1060, 340, 960, '#fff', pk(t, 1.00), 58); arrT(g, 440, 900, 440, 640, '#ffd23c', 36, k); tagT(g, 'మళ్ళీ వాలు', 850, 560, 820, 690, '#fff', pk(t, 4.30), 58); tagT(g, 'పంపు', 760, 1110, null, null, '#e01b1b', pk(t, 2.20), 64); }, items: [sayT('లోతుకి వెళ్ళిపోతే?', 0, 5.5, 0.70, '#8338ec', { hide: 2.20 }), sayT('పంపుతో పైకి!', 0, 5.5, 2.24, '#e01b1b')] });
}
