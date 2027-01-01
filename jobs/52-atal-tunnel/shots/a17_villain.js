// Just when they thought all was well, the real villain came!
import { Wd, art, boom, boreT, dropT, pk, poly, sayT, workT } from './atal.js';
export async function build({ dur = 3.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.67 boom 2.47 boom 3.17
  return art(stage, dur, { bg: g => boreT(g), fg: (g, t) => { const v = t > 2.37; if (!v) { for (let i = 0; i < 3; i++) workT(g, 270 + i * 270, 1226 - Math.abs(Math.sin(t * 7 + i)) * 24, 440, 'h', 'up', ['#ff8a1a', '#2f7fd0', '#1f9d4d'][i]); } else { g.fillStyle = 'rgba(120,10,10,' + (.25 + .1 * Math.sin(t * 12)) + ')'; g.fillRect(0, 0, 1080, 1920); dropT(g, 540, 780, 270 * pk(t, 2.37) * (1 + .03 * Math.sin(t * 11)), '#1c6fc0', 'a'); for (const s of [-1, 1]) poly(g, [[540 + s * 150, 560], [540 + s * 260, 420], [540 + s * 230, 620]], '#e01b1b', 14); } }, items: [sayT('అంతా బానే ఉంది...', 0, 5.5, 0.57, '#1f9d4d', { hide: 2.33 }), sayT('విలన్ వచ్చాడు!', 0, 5.5, 2.37, '#e01b1b')], shake: [[2.47, .06]] });
}
