// My brother hears scoldings late too!
import { Wd, art, ez, personD, pk, roomT, sayT, tagT } from './fire.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.10 pop 2.20
  return art(stage, dur, { bg: g => roomT(g, '#d9f2dc', 1180), fg: (g, t) => { personD(g, 260, 1230, 620, 'pinni', 'a', 'up'); personD(g, 800, 1230, 480, 'kid', t > 2.20 ? 'o' : 'z', 'down'); for (let i = 0; i < 3; i++) { const q = ez((t - 0.90 - i * .1) / 1.3); g.beginPath(); g.arc(330, 740, 110 + i * 60 + q * 110, -.6, .6); g.lineWidth = 18; g.strokeStyle = '#e01b1b'; if (t > 0.70) g.stroke(); } tagT(g, '...ఏంటి?', 790, 560, null, null, '#fff', pk(t, 2.10), 76); }, items: [sayT('తమ్ముడికి తిట్టు కూడా లేటే!', 0, 5.5, 1.10, '#8338ec')] });
}
