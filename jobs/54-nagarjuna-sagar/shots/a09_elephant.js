// Like a small boy pushing an elephant!
import { Wd, art, cloudT, dropT, elepT, line, personD, sayT, skyT } from './sagar.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 pop 1.03
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#7cc8f2', '#e4f3fb'); cloudT(g, 250, 430, .8, '#f4f9fc'); g.fillStyle = '#8fc27a'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); }, fg: (g, t) => { elepT(g, 600, 1190, .88, 'h'); g.save(); g.translate(225 + Math.abs(Math.sin(t * 7)) * 20, 1190); g.rotate(.18); personD(g, 0, 0, 330, 'kid', 'a', 'hold'); g.restore(); for (let i = 0; i < 2; i++) dropT(g, 150 + i * 90, 850 + ((t * 2 + i * .5) % 1) * 50, 15, '#8fe3ff', null, 5); }, items: [sayT('ఏనుగుని తోసినట్టు!', 0, 5.5, 0.13, '#8338ec')] });
}
