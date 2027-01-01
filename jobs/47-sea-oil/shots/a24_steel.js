// So that the hole doesn't fall in, steel pipes go in and cement around them.
import { Wd, art, cir, ez, h1, lerp, look, pk, sayT, seaW, tagT } from './seaoil.js';
export async function build({ dur = 4.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.37 whoosh 1.97 rush 3.67 ding 4.37
  return art(stage, dur, { fg: (g, t) => look(g, 540, 1180, 1.75, () => { const c = lerp(880, 1470, ez((t - 1.87) / 1)); seaW(g, t, { riser: 905, hole: 1480, cas: t > 1.82 ? c : 0, cem: ez((t - 3.37) / 1) }); if (t < 1.97) for (let i = 0; i < 9; i++) { const q = (h1(i) + t * .9) % 1, s = i % 2 ? 1 : -1; cir(g, 540 + s * lerp(44, 8, q), 980 + h1(i + 4) * 260 + q * q * 200, 13, '#b98a4e', 5); } tagT(g, 'స్టీల్ పైపు', 705, 1060, 575, 1080, '#fff', pk(t, 2.17), 42); tagT(g, 'సిమెంట్', 360, 1260, 492, 1250, '#4a4f57', pk(t, 3.67), 42); }), items: [sayT('గొయ్యి కూలకుండా...', 0, 5.5, 0.27, '#8338ec', { hide: 1.77 }), sayT('స్టీల్ + సిమెంట్', 0, 5.5, 1.81, '#1f9d4d')] });
}
