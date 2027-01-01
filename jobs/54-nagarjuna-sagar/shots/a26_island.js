// Now that hill is an island in the water! You can go only by boat.
import { Wd, art, boatT, cir, cloudT, ez, lerp, line, personD, pk, sayT, skyT, stupT, tagT, wavT } from './sagar.js';
export async function build({ dur = 5.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 2.20 rush 3.50 ding 4.30
  return art(stage, dur, { bg: g => { skyT(g, 900, '#5cb8f5', '#dcf0fa'); cloudT(g, 220, 420, .8, '#f2f8fc'); g.fillStyle = '#9cc4a0'; g.beginPath(); g.moveTo(0, 800); g.quadraticCurveTo(200, 700, 420, 800); g.fill(); }, fg: (g, t) => { g.beginPath(); g.moveTo(330, 900); g.quadraticCurveTo(480, 640, 640, 640); g.quadraticCurveTo(820, 640, 1000, 900); g.closePath(); g.fillStyle = '#7fae7a'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); stupT(g, 650, 650, .48); for (const X of [470, 850]) { line(g, [[X, 760], [X, 690]], INK, 20); cir(g, X, 670, 44, '#3c9d3a', 12); } wavT(g, 0, 1080, 850, t, '#2f8fd6', 1080, 12); boatT(g, lerp(-280, 420, ez((t - 2.80) / 1.7)), 1080 + Math.sin(t * 4) * 8, .9, () => { for (let i = 0; i < 3; i++) personD(g, -130 + i * 130, -40, 220, ['babai', 'pinni', 'kid'][i], 'h', 'up'); }); tagT(g, 'దీవి', 650, 800, null, null, '#fff', pk(t, 2.10), 72); }, items: [sayT('ఇప్పుడు అది ఒక దీవి!', 0, 5.5, 2.00, '#2f7fd0', { hide: 3.60 }), sayT('పడవలోనే వెళ్ళాలి!', 0, 5.5, 3.64, '#8338ec')] });
}
