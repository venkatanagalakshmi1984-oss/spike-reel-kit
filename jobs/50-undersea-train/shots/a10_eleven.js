// Step two, digging: they brought eleven big machines.
import { Wd, art, boom, clamp01, flatT, pk, sayT, tbmT } from './utrain.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 2.07 boom 3.17
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { const n = Math.floor(clamp01((t - 1.87) / 1.1) * 11); if (t < 1.87) tbmT(g, 800, 800, 1.15, t, { spin: 1, m: 'h' }); else for (let i = 0; i < n; i++) tbmT(g, i < 9 ? 355 + (i % 3) * 308 : 510 + (i - 9) * 308, 560 + Math.floor(i / 3) * 175, .46 * pk(t, 1.87 + i * .1), t, { spin: 1, m: 'h', s: String(i + 1), c: ['#ffb703', '#8fd6fb', '#ff8a7a', '#8fdc9a'][i % 4] }); }, items: [sayT('2. తవ్వడం', 0, 5.5, 0.27, '#e01b1b', { hide: 1.97 }), sayT('11 పెద్ద మెషిన్లు!', 0, 5.5, 2.01, '#8338ec')], shake: [3.22] });
}
