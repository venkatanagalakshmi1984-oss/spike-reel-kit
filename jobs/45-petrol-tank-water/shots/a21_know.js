// How do the pump people find out?
import { Wd, art, at, cloudT, line, personD, pk, pumpT, qT, rr, sayT, skyT, topW, txtT } from './fuel.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.87 pop 1.47
  return art(stage, dur, { bg: g => { topW(g, {}); g.fillStyle = '#9aa3ab'; g.fillRect(0, 556, 1080, 1400); skyT(g, 900, '#58b6f4', '#e8f8ff'); cloudT(g, 820, 400, 1.1); at(g, -60, 420, 1.35, () => { for (const x of [60, 760]) rr(g, x, 0, 44, 520, 4, '#cfd6dc', INK, 10); rr(g, 10, -60, 840, 100, 14, '#e01b1b', INK, 12); txtT(g, 'పెట్రోల్ బంక్', 430, -8, 66, '#fff'); }); g.fillStyle = '#9aa3ab'; g.fillRect(0, 1110, 1080, 820); line(g, [[0, 1110], [1080, 1110]], INK, 12); pumpT(g, 300, 1120, 1.7); }, fg: (g, t) => { personD(g, 700, 1180 + Math.sin(t * 8) * 5, 640, 'guy', 'o', 'open', { body: '#e63946' }); qT(g, 900, 620, 78, pk(t, 1.37)); }, items: [sayT('ఎలా తెలుస్తుంది?', 0, 5.5, 1.37, '#8338ec')] });
}
