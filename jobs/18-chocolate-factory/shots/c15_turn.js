// Ginjalani tippi tippi veyistaaru: beans tumble round and round inside.
import { Wd, bean, drumP, factory, say, show } from './choco.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = drumP(4.2);
  return show(stage, dur, { set: 'factory', cam: [3.1, 9.6, 8.8], items: [{ o: d, at: [0, 3.5, .2] }, ...[0, 1, 2, 3, 4].map(i => ({ o: bean(.75, i % 2 ? 'shout' : 'worry', ['#8a4a26', '#7a3f20'][i % 2]), at: [0, 3.5, .7 + i * .03] })), say('ROASTING', 0, 6.05, 1.45, '#e01b1b')], f: (t, { I }) => { d.userData.turn(t * 3); for (let i = 0; i < 5; i++) { const a = t * 3.4 + i * 1.257, g = I[1 + i].g; g.position.x = Math.sin(a) * 1.05; g.position.y = 3.5 - Math.cos(a) * 1.05; g.rotation.z = -a; } } });
}
