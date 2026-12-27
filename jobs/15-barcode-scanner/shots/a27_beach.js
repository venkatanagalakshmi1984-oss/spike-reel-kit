// Beach lo koorchuni: he sits on the sand under the sun.
import { Wd, beachS, flat, line, pic, say, show } from './barcode.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = beachS;
  return show(stage, dur, { set: st => S(st), cam: [2.6, 9.8, 9], who: [['guy', -.2, 2.7, 'happy smug smirk THINK +seated shirt:#f4f1ea hat:flat:#8a5a32', { z: 1.2, bob: .02 }]], items: [{ o: pic(900, 900, 2.6, g => { line(g, [[450, 240], [450, 880]], '#1c1612', 40); line(g, [[450, 240], [450, 880]], '#f4f1ea', 20); const C = ['#e63946', '#fff', '#e63946', '#fff', '#e63946', '#fff']; for (let i = 0; i < 6; i++) { const a = Math.PI + i * Math.PI / 6; g.beginPath(); g.moveTo(450, 400); g.arc(450, 400, 370, a, a + Math.PI / 6); g.closePath(); g.fillStyle = C[i]; g.fill(); g.lineWidth = 16; g.strokeStyle = '#1c1612'; g.stroke(); } }), at: [.95, 2.55, .2] }, say('AT THE BEACH', 0, 5.4, 0.17, '#ffd23c')] });
}
