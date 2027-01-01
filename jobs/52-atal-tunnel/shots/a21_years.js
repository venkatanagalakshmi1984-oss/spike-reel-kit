// Because of this the work was delayed for years.
import { Wd, art, at, boom, clamp01, flatT, pk, rr, sayT, txtT, workT } from './atal.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 pop 1.23 pop 1.73 boom 2.33
  return art(stage, dur, { bg: g => flatT(g, '#ffd9c4', '#b0502c'), fg: (g, t) => { const n = Math.floor(clamp01((t - 0.43) / 1.9) * 5); for (let i = 0; i <= n && i < 5; i++) at(g, 380 + i * 60, 760 + i * 22, pk(t, 0.23 + i * .38), () => { rr(g, -210, -230, 420, 440, 34, '#fff', INK, 18); rr(g, -210, -230, 420, 120, 34, '#e01b1b', INK, 18); txtT(g, 'సంవత్సరం', 0, -168, 66, '#fff'); txtT(g, String(i + 1), 0, 50, 220, INK); }, -.06 + i * .03); workT(g, 880, 1230, 420, 's', 'down'); }, items: [sayT('ఏళ్ళ తరబడి ఆలస్యం!', 0, 5.5, 1.33, '#c2410c')] });
}
