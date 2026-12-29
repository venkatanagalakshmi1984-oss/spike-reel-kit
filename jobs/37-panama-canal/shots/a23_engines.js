// Pakkana chinna railu enginelu taallato odani madhyalo unchutaayi: small train engines beside keep the ship in the middle with ropes.
import { Wd, canS, engM, line, pic, say, shipF, show } from './canal.js';
export async function build({ dur = 4.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const rope = (s) => pic(700, 300, 1.0, g => { for (const [k, c] of [[36, '#1c1612'], [18, '#c98b3c']]) line(g, [[s < 0 ? 20 : 680, 260], [s < 0 ? 680 : 20, 40]], c, k); });
  return show(stage, dur, { set: st => canS(st), cam: [3.0, 9.7, 8.4], items: [{ o: shipF(1.9, 'happy'), at: [0, 3.35, .4], sway: [.03, 3] }, { o: engM(1.05, 'happy'), at: [-1.25, 2.2, .8], pop: 0.97 }, { o: engM(1.05, 'smug'), at: [1.25, 2.2, .8], pop: 1.17 }, { o: rope(-1), at: [-.85, 2.8, .7], pop: 2.06 }, { o: rope(1), at: [.85, 2.8, .7], pop: 2.12 }, say('SMALL TRAIN ENGINES', 0, 5.8, 0.68, '#2f7fd0', { hide: 2.67 }), say('KEEP IT IN THE MIDDLE', 0, 5.8, 2.74, '#1f9d4d')] });
}
