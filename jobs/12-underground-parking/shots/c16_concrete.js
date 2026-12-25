// Kinda nunchi concrete nimputaaru; Telikaina burada paiki vachestundi; Sare nenu veltaa: concrete rises from the bottom and the mud floats up and says bye.
import { Wd, clamp01, flow, ground, mug, say, show, slot } from './park.js';
export async function build({ dur = 5.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const T = slot(1.9, '#9c8260'), K = slot(1.9, '#b9bfc5', -.88), P = slot(.28, '#ffb703', -.7); scene.add(T, K, P); const f = flow(scene, 40, '#b9bfc5', .1, 0), o = flow(scene, 60, '#9c8260', .13, 0); const mm = mug('happy', 1.0), kk = mug('smug', 1.1); scene.add(mm, kk);
  return show(stage, dur, { set: 'none', cam: [3.3, 10.2, 8.9], items: [say('CONCRETE', 0, 6.3, 0.53, '#ffffff', { hide: 3.53 }), say('OK, BYE!', 0, 6.2, 3.63, '#ffd23c')], f: t => { const u = Wd.ease(clamp01((t - 0.43) / 4)), y = .4 + 3.8 * u; T.userData.fill(0, .4, 4.35); K.userData.fill(0, .4, y); P.userData.fill(0, Math.max(.7, y - .5), 5.4); P.visible = u < .97; f(t, u < .95 ? 1 : 0, [0, y - .3, -.4], [.6, y + .1, -.4], .1, .8, 1.2); mm.position.set(.45, Math.min(4.05, y + .55) + (t > 3.53 ? .8 * clamp01((t - 3.53) / .4) : 0), -.55); kk.position.set(-.45, Math.max(.7, y - .9), -.6); kk.visible = u > .3; const ov = u > .55 ? 1 : 0; o(t, ov, [.9, 4.4, -.4], [2.6, 4.5, -.3], .35, .3, .9); } });
}
