// The moon peeps out from behind a cloud
import { Wd, cam2, clouds, dots, glow, h1, moon, moonP, puffC, show, village } from './vj.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'moon', g: 'grass', clouds: false, d: { c: '40,56,120', a: .4, n: 18, dust: '#fff2b0' } }); scene.children.forEach(o => { if (o.isGroup && o.userData.lit) o.userData.lit(1); }); const st = dots(scene, 90, { r: .05, color: '#ffffff', glow: 2 }); for (let i = 0; i < 90; i++) st.put(i, (h1(i) - .5) * 12, 3.5 + h1(i + 200) * 8, -6, .4 + h1(i + 400)); const mn = moonP(2.3, 'happy');
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 3.0, 9], [0, 4.0, 0], [0, 3.3, 8], [0, 4.2, 0]), items: [{ o: mn, at: [.2, 3.6, -1.2], mv: [[.3, 1.1, [.35, 5.0, -1.2]]], mood: [[0, 'smug'], [1.2, 'happy']] }, { o: puffC(3.5, '#aab8ee', 'calm'), at: [-.5, 3.8, -.6], mv: [[0, dur, [-.75, 3.75, -.6]]] }, { o: puffC(2.5, '#93a4e2', 'none'), at: [1.5, 3.3, -.5], mv: [[0, dur, [1.8, 3.25, -.5]]] }] });
}
