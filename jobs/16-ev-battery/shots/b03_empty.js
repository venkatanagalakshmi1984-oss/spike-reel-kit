// Lopala battery ledu: inside the bonnet there is only a spider web.
import { Wd, flat, mug, pic, rr, say, show, web } from './ev.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#33b887', '#14573f'], cam: [3.1, 9.4, 8.6], items: [{ o: pic(1000, 640, 3.7, g => { rr(g, 14, 14, 972, 612, 60, '#15191e', '#1c1612', 24); }), at: [0, 3.5, 0] }, { o: web(1.5), at: [-.95, 4.1, .2], pop: 0.10 }, { o: pic(400, 300, 1.9, g => { g.beginPath(); g.ellipse(200, 150, 186, 136, 0, 0, 7); g.fillStyle = '#c9f2de'; g.fill(); }), at: [.6, 3.4, .15], pop: 0.20 }, { o: mug('sad', 1.4), at: [.6, 3.42, .2], pop: 0.20 }, say('EMPTY!', 0, 5.6, 0.45, '#e01b1b')], shake: [0.45] });
}
