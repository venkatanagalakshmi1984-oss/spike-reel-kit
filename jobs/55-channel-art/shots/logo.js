// Channel picture: the little girl with the missing tooth in front of a bright sun.
import { THREE, Wd, show, canvasTex, noAO } from './gg.js';
export async function build({ dur = 1 } = {}) {
  const stage = Wd.makeStage({ night: false }); noAO(stage); stage.hemi.intensity = 2.3; stage.renderer.toneMappingExposure = 1.05;
  const t = canvasTex(1200, 1200, (g, W, H) => { const q = g.createRadialGradient(600, 600, 60, 600, 600, 800); q.addColorStop(0, '#ffb000'); q.addColorStop(.5, '#ff7a00'); q.addColorStop(1, '#c81e00'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,196,0,.55)'; for (let i = 0; i < 14; i++) { const k = i * Math.PI / 7; g.beginPath(); g.moveTo(600, 600); g.lineTo(600 + Math.cos(k) * 1400, 600 + Math.sin(k) * 1400); g.lineTo(600 + Math.cos(k + .22) * 1400, 600 + Math.sin(k + .22) * 1400); g.closePath(); g.fill(); } });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ map: t, fog: false })); p.position.set(0, 2.2, -3); p.userData.billboard = true; stage.scene.add(p);
  const k = { pos: [0, 2.2, 6], look: [0, 2.2, 0], fov: 22.5 };
  return show(stage, dur, { set: 'none', keys: [{ t: 0, ...k }, { t: 1, ...k }], who: [['chinni', 0, 3.6, 'happy none grin m:tooth+blush', { z: .6, y: -.38, bob: .001 }]] });
}
