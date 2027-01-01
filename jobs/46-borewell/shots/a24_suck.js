// Sucking from above lifts water only about 30 feet.
import { Wd, arrT, art, boom, crossT, ez, faceT, lerp, line, pk, rr, sayT, skyT, soilT, tagT, txtT } from './bore.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.97 boom 2.47
  return art(stage, dur, { bg: g => { skyT(g, 560); soilT(g, 0, 560, 1080, 1920, '#b07a44', '#6a4222', 9); line(g, [[0, 560], [1080, 560]], INK, 11); }, fg: (g, t) => { const k = ez((t - 0.87) / 1.2); rr(g, 440, 420, 200, 140, 20, '#2f7fd0', INK, 15); faceT(g, 540, 480, 52, k > .9 ? 's' : 'a'); txtT(g, 'మోటార్', 760, 480, 62, INK); rr(g, 508, 556, 64, 680, 4, '#f4f7f9', INK, 13); rr(g, 430, 1100, 220, 180, 30, '#2f8fd6', INK, 13); g.fillStyle = '#2f8fd6'; { const Y = lerp(1100, 850, k) + Math.sin(t * 18) * 6; g.fillRect(516, Y, 48, 1225 - Y); }; arrT(g, 680, 1096, 680, 850, '#e01b1b', 24, k); line(g, [[470, 846], [760, 846]], '#e01b1b', 9); tagT(g, '30 అడుగులు', 835, 970, null, null, '#e01b1b', pk(t, 2.12), 58); crossT(g, 300, 700, 84, pk(t, 2.47)); }, items: [sayT('పైనుంచి పీలిస్తే...', 0, 5.5, 0.07, '#2f7fd0', { hide: 1.67 }), sayT('ముప్పై అడుగులే!', 0, 5.5, 1.71, '#e01b1b')], shake: [2.52] });
}
