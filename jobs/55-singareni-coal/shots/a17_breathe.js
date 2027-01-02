// This solves the breathing problem too!
import { FY, RY, Wd, art, ez, galT, gaugT, h1, lerp, line, pk, sayT, tickT, workT } from './coal.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.20 ding 1.60
  return art(stage, dur, { fg: (g, t) => { galT(g, t, { props: 1 }); g.fillStyle = 'rgba(120,200,255,.20)'; g.fillRect(0, RY, 1080, FY - RY); for (let i = 0; i < 8; i++) { const q = (h1(i) + t * .9) % 1, X = -100 + q * 1200, Y = 660 + i * 58; line(g, [[X, Y], [X + 45, Y - 20, X + 90, Y], [X + 130, Y + 18, X + 170, Y]], '#bfeaff', 12); } workT(g, 420, FY - 4, 490 + Math.sin(t * 4) * 8, 'h', 'open'); gaugT(g, 850, 800, lerp(.1, .95, ez((t - 0.20) / 1.2)), 'గాలి'); tickT(g, 640, 830, 90, pk(t, 1.55)); }, items: [sayT('ఊపిరి సమస్య కూడా తీరింది!', 0, 5.5, 1.00, '#1f9d4d')] });
}
