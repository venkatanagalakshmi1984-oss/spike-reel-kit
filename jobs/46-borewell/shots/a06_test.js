// So first they test where the water may be.
import { Wd, art, boreW, crackW, line, look, personD, pk, qT, rr, sayT } from './bore.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.33 zap 2.03
  return art(stage, dur, { fg: (g, t) => look(g, 540, 205, .9, () => { boreW(g, t, { wet: 0 }); g.save(); g.translate(0, -1110); crackW(g, 1); g.restore(); personD(g, 330, 0, 400, 'guy', 'h', 'hold', { body: '#ff8a1a' }); rr(g, 440, -150, 170, 110, 16, '#1c1612', INK, 11); rr(g, 456, -136, 138, 74, 8, '#8dff6a', INK, 5); line(g, [[466, -96], [500, -96], [516, -126], [536, -72], [552, -96], [586, -96]], INK, 7); for (const X of [460, 590]) line(g, [[X, -40], [X, 30]], INK, 14); for (let i = 0; i < 4; i++) { const r = ((t * .7 + i / 4) % 1) * 760; g.beginPath(); g.arc(525, 20, r, .5, Math.PI - .5); g.lineWidth = 13; g.strokeStyle = 'rgba(255,210,60,' + (1 - r / 800) + ')'; g.stroke(); } qT(g, 850, 560, 70, pk(t, 1.33)); qT(g, 180, 640, 70, pk(t, 1.53)); }, 760), items: [sayT('నీళ్ళు ఎక్కడ? పరీక్ష!', 0, 5.5, 1.03, '#8338ec')] });
}
