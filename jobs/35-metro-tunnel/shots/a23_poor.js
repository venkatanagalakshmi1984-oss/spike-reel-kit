// Paapam goda, kattindi nuvve tannedi nuvve: poor wall, you built me and you kick me.
import { Wd, drop, flat, ringG, say, show } from './metro.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = ringG(3.3, 'sad');
  return show(stage, dur, { set: ['flat', '#b9d6f2', '#4f7fb8'], cam: [3.0, 9.5, 8.3], items: [{ o: R, at: [0, 3.15, .5], jit: .015 }, { o: drop(.4), at: [-.75, 2.75, .9], pop: 0.40, bob: [.2, 5] }, { o: drop(.4), at: [.75, 2.7, .9], pop: 0.60, bob: [.2, 6] }, say('POOR WALL...', 0, 5.7, 0.15, '#8338ec', { hide: 0.96 }), say('YOU BUILT ME...', 0, 5.7, 1.01, '#2f7fd0', { hide: 1.80 }), say('AND YOU KICK ME?!', 0, 5.7, 1.85, '#e01b1b')], shake: [1.90] });
}
