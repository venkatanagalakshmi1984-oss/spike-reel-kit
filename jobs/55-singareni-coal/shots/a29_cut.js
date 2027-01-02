// ...scrapes off the coal!
import { Wd, art, ez, faceW, lerp, sayT } from './coal.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.17 rush 0.77
  return art(stage, dur, { fg: (g, t) => { faceW(g, t, { fx: lerp(820, 850, ez((t - 0.07) / 1.2)), dr: 800 + Math.sin(t * 3.4) * 70, sx: 330, man: 'h', m: 'h', back: undefined }); }, items: [sayT('బొగ్గుని గీకేస్తుంది!', 0, 5.5, 0.17, '#1f9d4d')], shake: [[0.27, .03], [0.67, .03], [1.07, .03]] });
}
