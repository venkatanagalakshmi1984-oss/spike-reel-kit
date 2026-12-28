// Sannani kaddeelu ring ni laagi pattukuntaayi: thin spokes pull the ring.
import { Wd, arrow2, flat, say, show, wheelP } from './stadium.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.8], items: [{ o: wheelP(3.2, 'smug'), at: [0, 3.2, .4], pulse: [.015, 14] }, ...[0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 + Math.PI / 4; return { o: arrow2(.75, '#e01b1b'), at: [Math.cos(a) * 1.25, 3.2 + Math.sin(a) * 1.25, 1], rot: a + Math.PI, pop: 1.52 + i * .08, mv: [[1.97, 3.07, [Math.cos(a) * .8, 3.2 + Math.sin(a) * .8, 1]]] }; }), say('THIN SPOKES', 0, 5.75, 0.17, '#2f7fd0', { hide: 1.47 }), say('PULL THE RING', 0, 5.75, 1.51, '#e01b1b')] });
}
