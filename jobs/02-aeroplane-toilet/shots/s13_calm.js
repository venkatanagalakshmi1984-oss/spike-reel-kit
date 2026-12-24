// Aayana cool-ga annadu, okkasari flush nokkandi: engineer in shades, tea in hand, one finger up.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage(); airport(stage);
  const mug = `<g transform="translate(-118 205)"><rect x="-26" y="-34" width="52" height="58" rx="8" fill="#e63946" stroke="#1c1612" stroke-width="7"/><path d="M-28 -20 q-26 4 -20 24 q6 14 22 10" fill="none" stroke="#1c1612" stroke-width="8"/></g>`;
  const L = [-60, 150, -80, 250, -100, 215], up = [60, 150, 130, 150, 140, 40];
  const a = await actor(stage, 'engineer', { sip: { eyes: 'shades', brow: 'none', mouth: 'smirk', arms: [L, [60, 150, 90, 230, 92, 300]], extra: mug }, say: { eyes: 'shades', brow: 'none', mouth: 'open', arms: [L, up], extra: mug }, say2: { eyes: 'shades', brow: 'none', mouth: 'smile', arms: [L, up], extra: mug } }, [0, 0, 0], 2.2);
  const st = puffs(stage.scene, 4, '#ffffff', .22);
  return run(stage, dur, [{ t: 0, pos: [.9, 1.5, 5.4], look: [.1, 1.65, -2], fov: 46 }, { t: dur, pos: [.1, 1.7, 3.6], look: [0, 1.55, -2], fov: 44 }], t => { a.set(t < 1.75 ? 'sip' : t < 3.05 && Math.floor(t * 8) % 2 ? 'say' : 'say2'); a.bob(t, .012); st.forEach((s, i) => { const k = (i / 4 + t * .7) % 1; s.position.set(-.33 + Math.sin(k * 6) * .04, 1.25 + k * .45, .1); s.material.opacity = Math.sin(k * 3.14) * .5; }); });
}
