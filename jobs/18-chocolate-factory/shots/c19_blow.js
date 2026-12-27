// Gaali kodataaru, pottu egiripotundi: a fan blows the light skins away.
import { Wd, bean, factory, fan3, husk, say, show } from './choco.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = fan3(1.9);
  return show(stage, dur, { set: 'factory', cam: [3.0, 9.8, 8.9], items: [{ o: F, at: [-1.05, 3.2, .5] }, ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ o: husk(.42), at: [.3, 2.6, .9 + i * .02] })), ...[.4, 1.0, 1.55].map((x, i) => ({ o: bean(.55, i === 1 ? 'happy' : null, '#5a2f18'), at: [x, 2.2, 1.2] })), say('SKINS FLY AWAY', 0, 5.75, 0.93, '#2f7fd0')], f: (t, { I }) => { F.userData.turn(t); for (let i = 0; i < 8; i++) { const u = (t * .9 + i / 8) % 1, g = I[1 + i].g; g.position.set(-.2 + u * 2.9, 2.7 + u * 1.7 + Math.sin(t * 6 + i) * .2 + (i % 3) * .2, 1); g.rotation.z = t * 5 + i; } } });
}
