// Adi notu, mee notebook kaadu: it is a note, not your notebook.
import { Wd, bookP, flat, noteC, redX, say, show } from './note.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.5, 8.3], items: [{ o: noteC(1.85, 'angry'), at: [-.92, 3.2, .5] }, { o: bookP(1.5), at: [1.0, 3.1, .5], pop: 1.17 }, { o: redX(1.0), at: [1.0, 3.1, 1.0], pop: 1.87 }, say('IT IS A NOTE', 0, 5.7, 0.22, '#1f9d4d', { hide: 1.09 }), say('NOT YOUR NOTEBOOK!', 0, 5.7, 1.13, '#e01b1b')], shake: [1.92] });
}
