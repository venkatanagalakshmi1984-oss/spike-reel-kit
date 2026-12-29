// Etaa sumaaru padihenu vela tannulu: about 15,000 tonnes every year.
import { Wd, brikP, clamp01, counter, say, show, skyS } from './note.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.4, 1.0, '#14181c', '#8dff6a');
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: C, at: [0, 4.5, .8], pop: 0.23 }, ...Array.from({ length: 6 }, (_, i) => ({ o: brikP(1.05, i === 5 ? 'smug' : 'none'), at: [[-1.15, 0, 1.15, -.58, .58, 0][i], [2.35, 2.35, 2.35, 2.95, 2.95, 3.55][i], .5 + i * .03], pop: 0.53 + i * .12 })), say('EVERY YEAR', 0, 5.75, 0.21, '#2f7fd0', { hide: 1.23 }), say('ABOUT 15,000 TONNES', 0, 5.75, 1.27, '#e01b1b')], f: t => C.userData.set((Math.round(15 * clamp01((t - 0.63) / 1.1)) * 1000).toLocaleString('en-IN')) });
}
