// Each one can hold a thousand tonnes!
import { Wd, art, at, boom, ez, flatT, lerp, line, poly, sayT, suppT, txtT, workT } from './coal.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.23 ding 2.13
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { const q = ez((t - 0.83) / .35), y = lerp(-420, 735, q * q), d = q >= 1 ? 16 * Math.exp(-(t - 1.18) * 5) * Math.cos((t - 1.18) * 22) : 0; g.fillStyle = '#b5683a'; g.fillRect(0, 1185, 1080, 760); line(g, [[0, 1185], [1080, 1185]], INK, 14); at(g, 500, y + Math.max(0, d) * .8, 1, () => { poly(g, [[-330, 0], [-250, -350], [250, -350], [330, 0]], DKC(), 22); txtT(g, String(Math.round(lerp(0, 1000, ez((t - 0.63) / .8)))), 0, -210, 190, '#ffd23c'); txtT(g, 'టన్నులు', 0, -80, 100, '#fff'); }); function DKC() { return '#4a5058'; } suppT(g, 480, 1180, .83, t > 1.13 ? 'j' : 'h', { down: Math.max(0, d) }); workT(g, 890, 1182, 320, 'h', 'up'); }, items: [sayT('ఒక్కోటి ఎంత ఆపుతుంది?', 0, 5.5, 0.23, '#2f7fd0', { hide: 0.99 }), sayT('వెయ్యి టన్నులు!', 0, 5.5, 1.03, '#e01b1b')], shake: [[1.19, .14]] });
}
