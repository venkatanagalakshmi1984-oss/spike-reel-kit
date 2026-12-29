// Tarvaata bandi sakti mellagaa taggutundi: after that the car's energy slowly drops.
import { Wd, barG, clamp01, hillPts, parkS, say, show, trackG } from './coaster.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(hillPts(), { cw: .5 }), B = barG('ENERGY', 2.4), a = G.userData.find(-.9), b = G.userData.find(1.75);
  return show(stage, dur, { set: st => parkS(st), cam: [2.8, 10.1, 8.9], items: [{ o: G, at: [-.2, 2.1, .4] }, { o: B, at: [.6, 4.5, .8], pop: 0.80 }, say('ENERGY SLOWLY DROPS', 0, 5.95, 1.16, '#e01b1b')], f: t => { const u = clamp01((t - .2) / 2.4); G.userData.set(a + (b - a) * u); B.userData.set(1 - .8 * u); } });
}
