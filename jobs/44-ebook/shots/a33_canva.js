// Canva laanti app lo uchitangaa cheyochchu: you can make it free in an app like Canva.
import { Wd, brushP, flat, palP, phoneE, rr, say, show, txt } from './ebook.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.5, 8.3], items: [{ o: phoneE(1.8, { mood: 'happy', draw: g => { rr(g, 110, 160, 400, 540, 20, '#ffd23c', '#1c1612', 18); txt(g, 'COVER', 310, 240, 90, '#e01b1b', 340); } }), at: [-.75, 3.0, .5] }, { o: palP(1.6), at: [1.0, 3.6, .6], pop: 0.57, sway: [.1, 6] }, { o: brushP(.9), at: [1.0, 2.4, .8], pop: 0.77 }, say('IN AN APP LIKE CANVA', 0, 5.7, 0.12, '#2f7fd0', { hide: 1.11 }), say('FOR FREE!', 0, 5.7, 1.13, '#1f9d4d')] });
}
