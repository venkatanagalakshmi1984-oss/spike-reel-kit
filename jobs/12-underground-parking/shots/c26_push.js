// Avi oorukovu, kinda nunchi building ni paiki tostaayi: the water pushes the whole building up from below.
import { Wd, arrow2, ground, house2, say, show, slot, updown, villain } from './park.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const u = updown(2.4); u.userData.set(0, 3); const W = slot(6, '#2f7fd0', -1.05); scene.add(W); W.userData.fill(0, -1, 1.7); const ar = [-1, 0, 1].map(s => { const a = arrow2(.9, '#58b9f5'); a.rotation.z = 1.57; scene.add(a); return [a, s]; });
  return show(stage, dur, { set: 'none', cam: [3.2, 10.2, 9.2], items: [{ o: u, at: [0, 0, 0], mv: [[1.83, 2.63, [0, .25, 0]]], jit: .02 }, { o: house2(1.05, 'worry'), at: [0, 5.2, -.5], mv: [[1.83, 2.63, [0, 5.45, -.5]]], jit: .02 }, { o: villain(1.7, 'angry'), at: [-.3, .2, -.2], mv: [[0, 0.93, [-.3, 1.05, -.2]]], bob: [.12, 9] }, say('PUSH UP!', 0, 6.5, 2.07, '#e01b1b')], shake: [[1.93, .06], [2.33, .06]], f: t => ar.forEach(([a, s]) => { a.visible = t > 0.93; a.position.set(s * 1.6 + (s ? 0 : 99), 1.2 + .3 * ((t * 1.6) % 1), .3); }) });
}
