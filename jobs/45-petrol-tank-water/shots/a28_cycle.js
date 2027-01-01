// Grandpa says my vehicle has no fear, it is a bicycle.
import { Wd, art, boom, cloudT, cycT, line, personD, pk, sayT, skyT, talkT } from './fuel.js';
export async function build({ dur = 4.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.17 pop 1.57 boom 3.77
  return art(stage, dur, { bg: g => { skyT(g, 1000); cloudT(g, 260, 380); cloudT(g, 860, 460, .9); g.fillStyle = '#7cc46a'; g.fillRect(0, 940, 1080, 260); g.fillStyle = '#b98f5e'; g.fillRect(0, 1130, 1080, 800); line(g, [[0, 1130], [1080, 1130]], INK, 12); }, fg: (g, t) => { const s = pk(t, 3.47); if (t < 3.47) personD(g, 380, 1180 + Math.sin(t * 8) * 6, 660, 'tata', 'h', 'open'); else { personD(g, 290, 1180, 600, 'tata', 'h', 'hold'); cycT(g, 680, 1190, 1.15 * s, t); } talkT(g, 'నా బండికి\nఏ భయం లేదు!', 760, 480, pk(t, 1.59) * (t < 3.42 ? 1 : 0), -1, 60); }, items: [sayT('తాతయ్య అన్నాడు...', 0, 5.5, 0.37, '#2f7fd0', { hide: 3.43 }), sayT('అది సైకిల్! 😂', 0, 5.5, 3.47, '#e01b1b')], shake: [3.87] });
}
