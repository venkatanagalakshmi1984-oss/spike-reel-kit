// There is another story: old Buddhist buildings would go under the water.
import { Wd, art, boom, clamp01, lerp, line, pk, poly, rr, sayT, skyT, soilT, stupT, tagT, wavT } from './sagar.js';
export async function build({ dur = 4.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 rush 1.83 boom 4.13
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#f7b267', '#ffe9c8'); poly(g, [[-40, 1180], [200, 760], [480, 1180]], '#a88a68', 0); poly(g, [[600, 1180], [900, 700], [1200, 1180]], '#b89a74', 0); soilT(g, 0, 1160, 1080, 1920, '#c79a5e', '#7a5230', 4); line(g, [[0, 1160], [1080, 1160]], INK, 12); }, fg: (g, t) => { stupT(g, 540, 1165, 1.35); for (const X of [140, 950]) { rr(g, X - 30, 940, 60, 226, 6, '#e6dcc4', INK, 13); rr(g, X - 48, 916, 96, 34, 6, '#e6dcc4', INK, 12); } const k = clamp01((t - 1.83) / 2.4); if (k > 0) { g.save(); g.globalAlpha = .78; wavT(g, 0, 1080, lerp(1180, 600, k), t, '#2f8fd6', 760, 14); g.restore(); } tagT(g, 'పాత బౌద్ధ కట్టడం', 540, 480, 540, 690, '#fff', pk(t, 2.53), 62); }, items: [sayT('ఇంకో కథ!', 0, 5.5, 0.53, '#8338ec', { hide: 3.33 }), sayT('నీళ్ళలో మునిగిపోతాయి!', 0, 5.5, 3.37, '#e01b1b')] });
}
