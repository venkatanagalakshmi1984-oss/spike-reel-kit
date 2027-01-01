// Grandfather said: I'll board it too. But with my eyes closed!
import { Wd, art, boom, dropT, line, personD, pk, poly, rr, sayT, talkT } from './chenab.js';
export async function build({ dur = 4.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.43 boom 3.43
  return art(stage, dur, { bg: g => { g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#9a7a54'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 14); rr(g, 560, 420, 430, 480, 50, '#8fd0f5', INK, 20); g.save(); g.beginPath(); g.roundRect(570, 430, 410, 460, 44); g.clip(); poly(g, [[560, 900], [680, 620], [780, 780], [880, 600], [1000, 900]], '#9fb8cc', 0); g.restore(); rr(g, 560, 420, 430, 480, 50, null, INK, 20); }, fg: (g, t) => { const z = t > 3.23, j = Math.sin(t * 30) * 4; personD(g, 310 + (z ? j : 0), 1210, 620, 'tata', z ? 'z' : 'h', z ? 'up' : 'hold'); talkT(g, 'నేను కూడా\nఎక్కుతా!', 660, 530, pk(t, 1.43, 2.83), -1, 76); talkT(g, 'కళ్ళు\nమూసుకుని!', 660, 530, pk(t, 3.33), -1, 76); for (let i = 0; i < 3; i++) if (z) dropT(g, 200 + i * 110, 560 + ((t * 2 + i * .3) % 1) * 90, 16, '#8fe3ff', null, 5); }, items: [sayT('తాతయ్య ధైర్యం!', 0, 5.5, 0.53, '#8338ec')] });
}
