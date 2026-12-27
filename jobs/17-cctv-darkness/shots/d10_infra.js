// Daani peru infrared: the invisible light takes a bow.
import { Wd, cir, faced, flat, line, pic, say, show } from './cctv.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ff8aa5', '#8a1440'], cam: [3.1, 9.6, 8.7], items: [{ o: faced(pic(700, 700, 2.7, g => { for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; line(g, [[350 + Math.cos(a) * 220, 350 + Math.sin(a) * 220], [350 + Math.cos(a) * 320, 350 + Math.sin(a) * 320]], '#ffd0dc', 26); } cir(g, 350, 350, 210, '#e0204f', 20); }), 'happy', 1.25), at: [0, 3.3, .4], pop: 0.05, hop: [.12, 8] }, say('INFRARED', 0, 5.7, 0.90, '#e01b1b')], shake: [0.90] });
}
