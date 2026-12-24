// Samudram aduguna unna isukani: down on the seabed, rough corner-y sea grains wave hello.
import { SAND, Wd, bubble, fish, grain, popIn, run, section } from './sea.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = section(stage, { bed: -5 }); const G = Array.from({ length: 7 }, (_, i) => { const g = grain('rough', i % 3 === 1 ? 'love' : 'happy', .72); scene.add(g); return g; }); const F = [fish(.9), fish(.7, '#ffd23c')]; scene.add(...F); const lb = bubble('SEA SAND', 1.9, .6, { px: 200, bg: '#ffe9b0' }); lb.position.set(0, -2.3, .3); scene.add(lb);
  return run(stage, dur, [{ t: 0, pos: [0, -.6, 9], look: [0, -1.6, 0], fov: 46 }, { t: .75, pos: [0, -3.3, 7.4], look: [0, -3.65, 0], fov: 46 }, { t: dur, pos: [0, -3.3, 7.0], look: [0, -3.65, 0], fov: 46 }], t => { wv(t); G.forEach((g, i) => { const r = i > 3; g.position.set(r ? (i - 5) * .8 : (i - 1.5) * .8, (r ? -3.55 : -4.2) + Math.abs(Math.sin(t * 7 + i)) * .1, .1 + (r ? 0 : .1) + i * .01); g.rotation.z = Math.sin(t * 5 + i) * .1; }); F[0].position.set(1.6 - t * .8, -2.5, -.5); F[1].position.set(-.6 - t * .5, -2.1 + .1 * Math.sin(t * 4), -1.2); lb.scale.setScalar(popIn(t, 0.60)); });
}
