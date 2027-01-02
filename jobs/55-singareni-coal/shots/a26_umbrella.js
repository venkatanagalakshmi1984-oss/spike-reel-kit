// So they put up steel umbrellas.
import { FY, Wd, art, at, boom, ez, galT, line, pk, sayT, supfT, workT } from './coal.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.83 boom 1.03 boom 1.23
  return art(stage, dur, { fg: (g, t) => { galT(g, t); for (const [i, X] of [[0, 190], [1, 890], [2, 540]]) { const q = ez((t - 0.58 - i * .18) / .24); if (q > 0) { g.save(); g.beginPath(); g.rect(0, 0, 1080, FY + 7); g.clip(); g.translate(0, (1 - q) * 620); supfT(g, X, FY, 1.005, 'h'); g.restore(); } } if (t < 1.13) at(g, 540, 720, pk(t, 0.13, 0.95), () => { g.beginPath(); g.moveTo(-190, 40); g.quadraticCurveTo(-170, -150, 0, -160); g.quadraticCurveTo(170, -150, 190, 40); g.quadraticCurveTo(140, 0, 95, 40); g.quadraticCurveTo(48, 0, 0, 40); g.quadraticCurveTo(-48, 0, -95, 40); g.quadraticCurveTo(-140, 0, -190, 40); g.fillStyle = '#e01b1b'; g.fill(); g.lineWidth = 15; g.strokeStyle = INK; g.stroke(); line(g, [[0, 20], [0, 240], [0, 290, 46, 290], [84, 290, 80, 240]], INK, 20); }); workT(g, 365, FY - 2, 320, t > 0.83 ? 'h' : 'o', t > 0.83 ? 'up' : 'down'); workT(g, 715, FY - 2, 320, t > 0.83 ? 'h' : 'o', 'down', '#1f9d4d'); }, items: [sayT('ఉక్కు గొడుగులు!', 0, 5.5, 0.73, '#1f9d4d')], shake: [[0.83, .08], [1.03, .08], [1.23, .08]] });
}
