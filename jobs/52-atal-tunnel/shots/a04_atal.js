// This is the Atal Tunnel near Manali.
import { Wd, art, carT, lerp, look, mountT, pk, sayT, snowT, tagT } from './atal.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.70 pop 1.70
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 820, lerp(1, 1.12, t / 2.6), () => { mountT(g); carT(g, 400 + t * 110, 1146, .46, '#2f7fd0'); }, 820); snowT(g, t, 30); tagT(g, 'మనాలి', 210, 870, 90, 980, '#1f9d4d', pk(t, 0.70), 70); tagT(g, 'లాహౌల్', 870, 870, 990, 980, '#8338ec', pk(t, 1.20), 62); }, items: [sayT('అటల్ టన్నెల్', 0, 5.5, 1.64, '#e01b1b')] });
}
