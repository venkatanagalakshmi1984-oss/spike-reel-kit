// In the child's eyes: her father and his umbrella
import { Wd, bigEyes, cam2, glow, h1, rainFall, show, weather } from './dd.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const e = await bigEyes(); e.position.set(0, 3, 0); scene.add(e); weather(stage, 'mon', 40, 200); const sp = Array.from({ length: 12 }, () => { const s = glow(.5, '255,255,255', 1); scene.add(s); return s; }); const rn = rainFall(scene, 120, [0, 1.6], 3);
    return show(stage, dur, { set: 'none', keys: cam2(dur, [0, 3.0, 10.2], [0, 3.0, 0], [.55, 3.2, 5.9], [.6, 3.15, 0]), f: t => { const b = t > .55 && t < .8 ? Math.sin((t - .55) / .25 * Math.PI) : t > 1.9 && t < 2.1 ? Math.sin((t - 1.9) / .2 * Math.PI) : 0; e.userData.blink(b); e.userData.look(Math.sin(t * 2) * .05, Math.sin(t * 1.4) * .03); rn(t); sp.forEach((s, i) => { const q = (t * .8 + h1(i)) % 1; s.position.set((h1(i + 4) - .5) * 4.4, 2 + h1(i + 7) * 2.6, .4); s.scale.setScalar(.5 * Math.sin(q * Math.PI)); }); } });
}
