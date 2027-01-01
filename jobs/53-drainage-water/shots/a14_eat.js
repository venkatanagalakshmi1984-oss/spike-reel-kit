// They eat up the dirt dissolved in the water!
import { Wd, art, bacT, clamp01, h1, poly, sayT } from './drain.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.67 pop 1.67 pop 1.97 ding 2.37
  return art(stage, dur, { bg: g => { const q = g.createLinearGradient(0, 0, 0, 1920); q.addColorStop(0, '#a9b070'); q.addColorStop(1, '#5f6b3a'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); }, fg: (g, t) => { const k = clamp01((t - 0.87) / 1.5); g.fillStyle = `rgba(120,200,240,${k * .75})`; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 34; i++) { const on = h1(i + 8) > k; if (on) poly(g, Array.from({ length: 7 }, (_, j) => { const a = j * .9, r = 22 + h1(i + j) * 14; return [110 + h1(i) * 860 + Math.cos(a) * r, 380 + h1(i + 3) * 800 + Math.sin(a) * r]; }), '#6b4f26', 7); } for (let i = 0; i < 6; i++) { const x = 230 + (i % 2) * 560 + Math.sin(t * 1.7 + i * 2) * 120, y = 480 + Math.floor(i / 2) * 290 + Math.cos(t * 2 + i) * 40; bacT(g, x, y, 92, Math.sin(t * 14 + i) > 0 ? 'o' : 'h', ['#7ed957', '#4fd0a8'][i % 2], t + i); } }, items: [sayT('మురికిని తినేస్తాయి!', 0, 5.5, 0.97, '#e01b1b')] });
}
