// Like, subscribe, bell icon: buttons land on each word in front of the happy bulb.
import { THREE, Wd, bulb3, ending } from './sprink.js';
export async function build({ dur = 4.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = new THREE.Group(); for (const [x, c] of [[-1.5, '#ffd23c'], [0, '#e01b1b'], [1.5, '#1f9d4d']]) { const q = bulb3(1.7, c, 'happy'); q.position.x = x; b.add(q); } b.userData.tick = t => b.children.forEach((q, i) => { q.position.y = .15 * Math.abs(Math.sin(t * 5 + i)); });
  return ending(stage, dur, [0.51, 1.17, 1.78, 2.15], b, [0, 3.2, -3.4], ['guy', 'pinni', 'tata']);
}
