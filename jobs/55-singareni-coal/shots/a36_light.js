// With that, the lights in our homes glow!
import { Wd, art, bulbT, personD, plantT, roomT, rr, sayT } from './coal.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx click 1.42 ding 1.57
  return art(stage, dur, { fg: (g, t) => { const on = t > 1.37; roomT(g, '#ffe3b8', 1180); rr(g, 90, 430, 330, 320, 12, '#8a4a22', INK, 15); g.save(); g.beginPath(); g.rect(112, 452, 286, 276); g.clip(); g.fillStyle = '#26355e'; g.fillRect(112, 452, 286, 276); plantT(g, 220, 728, .9, t); g.restore(); rr(g, 112, 452, 286, 276, 4, null, INK, 11); personD(g, 330, 1215, 440, 'amma', on ? 'h' : '-', on ? 'up' : 'down'); personD(g, 560, 1215, 320, 'kid', on ? 'h' : 's', on ? 'up' : 'down'); personD(g, 830, 1215, 440, 'tata', on ? 'h' : '-', 'down'); if (!on) { g.fillStyle = 'rgba(8,10,30,.66)'; g.fillRect(0, 0, 1080, 1920); } bulbT(g, 680, 480, on ? 1 : 0, 1.15); }, items: [sayT('మన ఇళ్ళల్లో లైట్లు!', 0, 5.5, 0.67, '#c2410c')] });
}
