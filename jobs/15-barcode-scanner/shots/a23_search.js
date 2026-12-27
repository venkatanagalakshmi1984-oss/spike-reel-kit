// Computer vetukutundi: the computer searches a long list with a lens.
import { Wd, flat, lens2, pcP, pic, rr, say, show, txt } from './barcode.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const L = ['SOAP', 'RICE', 'MILK', 'BISCUIT', 'SUGAR']; const list = pic(700, 900, 2.2, g => { rr(g, 16, 16, 668, 868, 40, '#fffdf3', '#1c1612', 22); L.forEach((s, i) => { rr(g, 60, 60 + i * 160, 580, 130, 20, '#e6eef5', '#1c1612', 8); txt(g, s, 350, 128 + i * 160, 92, '#1c1612', 520); }); });
  return show(stage, dur, { set: ['flat', '#e8e0ff', '#8f7fd0'], cam: [3.1, 9.6, 8.8], items: [{ o: list, at: [.75, 3.5, .4] }, { o: pcP(1.7, 'worry'), at: [-1.15, 3.2, .5] }, { o: lens2(1.3), at: [.9, 4.6, 1.2], mv: [[0, 0.57, [.9, 2.3, 1.2]], [0.62, 1.07, [.75, 2.83, 1.2]]] }, say('SEARCHING...', 0, 5.8, 0.17, '#ffd23c')] });
}
