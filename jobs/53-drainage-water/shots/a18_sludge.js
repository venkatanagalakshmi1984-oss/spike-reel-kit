// The mud left at the bottom? In some places gas is taken from it...
import { Wd, art, at, cir, ez, h1, pk, plantB, qT, rr, sayT, txtT } from './drain.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.20 rush 2.80 pop 3.10
  return art(stage, dur, { bg: g => plantB(g), fg: (g, t) => { const k = ez((t - 2.60) / .8); at(g, 540, 1180, 1, () => { rr(g, -300, -330, 600, 330, 20, '#b9c2ca', INK, 18); g.beginPath(); g.ellipse(0, -330 - 60 * k, 290, 110 + 90 * k, 0, Math.PI, 0); g.lineTo(290, -320); g.lineTo(-290, -320); g.closePath(); g.fillStyle = '#ffe14a'; g.fill(); g.lineWidth = 18; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#6b4f26'; g.fillRect(-286, -190, 572, 176); for (let i = 0; i < 18; i++) { const q = (h1(i) + t * .8) % 1; if (k > 0) cir(g, -250 + h1(i + 3) * 500, -120 - q * 170, 10 + h1(i) * 8, '#ffe14a', 5); } txtT(g, 'బురద', 0, -96, 86, '#fff'); if (k > .5) txtT(g, 'గ్యాస్', 0, -400, 76 * pk(t, 3.00) + 1, INK); }); qT(g, 880, 560, 100, pk(t, 1.10, 2.50)); }, items: [sayT('మిగిలిన బురద?', 0, 5.5, 0.80, '#8a6a44', { hide: 3.00 }), sayT('గ్యాస్ వస్తుంది!', 0, 5.5, 3.04, '#e01b1b')] });
}
