// Copper gives it, but a little too hot and the colour vanishes!
import { SHP, Wd, art, cir, ez, lerp, line, nightT, pk, rr, sayT, tagT } from './fire.js';
export async function build({ dur = 4.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.17 rush 1.77 whoosh 3.77
  return art(stage, dur, { bg: g => nightT(g, { town: 0 }), fg: (g, t) => { const h = ez((t - 1.67) / 1.6), f = 1 - ez((t - 3.37) / .5); SHP.ball(54).forEach(([a, b], i) => { const c = `rgba(${Math.round(lerp(74, 235, 1 - f))},${Math.round(lerp(163, 240, 1 - f))},255,${.12 + .88 * f})`; line(g, [[400, 760], [400 + a * 280, 760 + b * 280]], c, 8); cir(g, 400 + a * 280, 760 + b * 280, 15, c, 0); }); rr(g, 838, 430, 84, 520, 42, '#fff', INK, 17); cir(g, 880, 990, 84, '#e01b1b', 18); const y = lerp(800, 470, h); line(g, [[880, 980], [880, y]], '#e01b1b', 40); tagT(g, 'రాగి', 400, 470, 400, 640, '#e0873c', pk(t, 0.07, 1.57), 84); tagT(g, 'వేడి!', 690, 540, 838, 560, '#e01b1b', pk(t, 2.57), 70); }, items: [sayT('రాగితో నీలం!', 0, 5.5, 0.07, '#2f7fd0', { hide: 1.67 }), sayT('వేడి ఎక్కువైతే మాయం!', 0, 5.5, 2.27, '#e01b1b')] });
}
