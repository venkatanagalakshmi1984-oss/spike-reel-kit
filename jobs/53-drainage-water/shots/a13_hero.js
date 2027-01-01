// Step three, the real heroes! Crores of bacteria we cannot see!
import { Wd, art, bacT, boom, flatT, pk, poly, sayT } from './drain.js';
export async function build({ dur = 4.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.30 boom 1.60 pop 2.90 rush 3.70
  return art(stage, dur, { bg: g => flatT(g, '#fff3b0', '#e39a1e'), fg: (g, t) => { if (t < 3.50) { const k = pk(t, 1.40); poly(g, [[540 - 250 * k, 1120], [540 - 130 * k, 760], [540 + 130 * k, 760], [540 + 250 * k, 1120], [540, 1070]], '#e01b1b', 17); bacT(g, 540, 790, 180 * (.3 + .7 * k), 'h', '#7ed957', t); } else for (let i = 0; i < 20; i++) bacT(g, 135 + (i % 5) * 195 + (Math.floor(i / 5) % 2) * 30, 520 + Math.floor(i / 5) * 190 + Math.sin(t * 5 + i) * 12, 60 * pk(t, 3.50 + i * .03), 'h', ['#7ed957', '#4fd0a8', '#a6e05a'][i % 3], t + i); }, items: [sayT('3. అసలు హీరోలు!', 0, 5.5, 0.30, '#e01b1b', { hide: 3.50 }), sayT('కోట్ల బ్యాక్టీరియా!', 0, 5.5, 3.54, '#1f9d4d')], shake: [1.60] });
}
