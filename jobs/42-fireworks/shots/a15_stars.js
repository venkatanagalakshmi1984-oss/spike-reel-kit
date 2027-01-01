// Inside are tiny pellets, called stars!
import { Wd, art, flatT, pk, sayT, shelT, tagT } from './fire.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.43 pop 1.63 ding 3.03
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { shelT(g, 540, 800, 1.1 * pk(t, 0.13), t); tagT(g, 'చిన్న గోలీలు', 540, 1180, 540, 970, '#fff', pk(t, 1.53), 70); tagT(g, 'స్టార్స్', 540, 800, null, null, '#ffd23c', pk(t, 2.93), 110); }, items: [sayT('బంతి లోపల ఏముంది?', 0, 5.5, 0.33, '#8338ec', { hide: 2.73 }), sayT('పేరే స్టార్స్!', 0, 5.5, 2.77, '#e01b1b')] });
}
