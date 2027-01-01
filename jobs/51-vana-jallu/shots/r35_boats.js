// Paper boats float in the stream
import { Wd, boat, cam2, puddle, rainFall, show, stream, tuft, wetWorld } from './vj.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const st = stream(scene, 1.6, 4.2, .04); const rn = rainFall(scene, 260, [0, 0], 8); const B = [boat(1.15, '#ffffff', '#ff5d7a'), boat(1.05, '#ffe98a', '#ff5d7a'), boat(.8, '#bfe6ff')]; B.forEach(b => scene.add(b)); for (const [x, z] of [[-1.9, -.7], [1.7, -.8], [0, -.9], [-1.5, 3.9], [1.7, 3.9]]) { const u = tuft(1, '#3f8a2e'); u.position.set(x, .3, z); scene.add(u); } const P = [[-1, 2.4, 1], [1.1, 1, 1]].map(p => puddle(scene, ...p, '#a9dff0')); P.forEach((p, i) => 0);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.5, 2.9, 6.9], [-.2, .9, .8], [.4, 2.3, 6.0], [.2, .9, .8]), f: t => { st(t); rn(t); P.forEach(p => p(t)); [[-1.5, 1.9], [-.35, 1.3], [-2.3, 2.9]].forEach(([x, z], i) => { B[i].position.set(x + t * (.62 - i * .05), .46 + Math.sin(t * 3.4 + i * 2) * .05, z); B[i].rotation.z = Math.sin(t * 2.7 + i) * .1; }); } });
}
