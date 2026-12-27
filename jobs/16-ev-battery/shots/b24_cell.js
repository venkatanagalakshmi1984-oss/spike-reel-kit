// Oka dabbaalo pedataaru, ade oka cell: the roll drops into a can and becomes a cell with a face.
import { Wd, can2, cell, flat, pic, rr, say, show } from './ev.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.9], items: [{ o: pic(300, 640, 1.2, g => { rr(g, 14, 40, 272, 580, 40, '#23262c', '#1c1612', 18); g.beginPath(); g.ellipse(150, 50, 130, 36, 0, 0, 7); g.fillStyle = '#e08a4a'; g.fill(); g.lineWidth = 14; g.stroke(); }), at: [0, 6.6, .2], mv: [[0.10, 0.70, [0, 3.0, .2], 'in']], hide: 0.75 }, { o: can2(1.75), at: [0, 2.8, .4], hide: 1.20 }, { o: cell(1.75, 'happy'), at: [0, 2.85, .5], pop: 1.20, hop: [.12, 9] }, say('ONE CELL', 0, 5.6, 1.50, '#1f9d4d')], shake: [0.72] });
}
