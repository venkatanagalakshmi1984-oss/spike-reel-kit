// Renders every shot of a job, joins them (hard cuts / 5-frame dissolves), lays audio/mix.wav, writes
// out/<name>_vN.mp4, a phone preview (<30 MB) and a Premiere/FCP7 XML.
// node tools/render_job.mjs jobs/<job> [--only s2] [--stills]   (run tools/build_audio.py first)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2); const J = path.resolve(args[0]); const rel = path.relative(path.join(ROOT, 'jobs'), J).replace(/\\/g, '/');
const E = JSON.parse(fs.readFileSync(path.join(J, 'edit.json'), 'utf8'));
const FPS = E.fps || 30, D = 5 / FPS, name = E.name || path.basename(J);
const run = (cmd, a) => { const r = spawnSync(cmd, a, { stdio: 'inherit', cwd: ROOT }); if (r.status) { console.error('failed:', cmd, a.join(' ')); process.exit(1); } };

// timeline: a dissolve overlaps the previous shot by D
let t = 0; const S = E.shots.map((s, i) => { const st = t - (i && s.in === 'dissolve' ? D : 0); t = st + s.dur; return { ...s, start: st }; });
const TOTAL = t;
const R = path.join(J, 'render'); fs.mkdirSync(R, { recursive: true });
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;

const assemble = args.includes('--assemble'); // join shots already in render/ without re-rendering
for (const s of assemble ? [] : S) {
  if (only && s.file !== only) continue;
  const shot = `jobs/${rel}/shots/${s.file}`;
  if (args.includes('--stills')) { run('node', ['engine/render.mjs', shot, '--dur', String(s.dur), '--stills', `0,${(s.dur / 2).toFixed(2)},${(s.dur - .05).toFixed(2)}`]); continue; }
  run('node', ['engine/render.mjs', shot, '--dur', String(s.dur), '--caps', `jobs/${rel}/captions.json`, '--offset', String(s.start.toFixed(3)), '--out', path.join(R, s.file + '.mp4')]);
}
if (only || args.includes('--stills')) process.exit(0);

// assemble
const out = path.join(J, 'out'); fs.mkdirSync(out, { recursive: true });
let v = 1; while (fs.existsSync(path.join(out, `${name}_v${v}.mp4`))) v++;
const final = path.join(out, `${name}_v${v}.mp4`), phone = path.join(out, `${name}_v${v}_phone.mp4`);
const inputs = S.flatMap(s => ['-i', path.join(R, s.file + '.mp4')]);
let fc = S.map((s, i) => `[${i}:v]settb=1/${FPS},setpts=N/${FPS}/TB[v${i}]`).join(';');
let cur = 'v0', L = S[0].dur;
S.slice(1).forEach((s, k) => {
  const i = k + 1, o = `x${i}`;
  if (s.in === 'dissolve') { fc += `;[${cur}][v${i}]xfade=transition=fade:duration=${D.toFixed(4)}:offset=${(L - D).toFixed(4)}[${o}]`; L = L - D + s.dur; }
  else { fc += `;[${cur}][v${i}]concat=n=2:v=1:a=0,settb=1/${FPS},setpts=N/${FPS}/TB[${o}]`; L += s.dur; }
  cur = o;
});
fc += `;[${cur}]format=yuv420p[vout]`;
run('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...inputs, '-i', path.join(J, 'audio', 'mix.wav'), '-filter_complex', fc, '-map', '[vout]', '-map', `${S.length}:a`,
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-shortest', '-movflags', '+faststart', final]);
run('ffmpeg', ['-hide_banner', '-v', 'error', '-y', '-i', final, '-vf', 'scale=720:1280', '-c:v', 'libx264', '-crf', '23', '-maxrate', '6M', '-bufsize', '12M', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', phone]);

// FCP7 XML: V1 shots cut at dissolve midpoints, A1 voice, A2 music, A3 sfx
const fr = x => Math.round(x * FPS), END = fr(TOTAL);
const url = p => 'file://localhost/' + p.replace(/\\/g, '/').replace(/ /g, '%20').replace(':', '%3a');
const rate = `<rate><timebase>${FPS}</timebase><ntsc>FALSE</ntsc></rate>`;
const cutAt = S.map((s, i) => i === 0 ? 0 : fr(s.start + (s.in === 'dissolve' ? D / 2 : 0)));
const vclips = S.map((s, i) => { const a = cutAt[i], b = i < S.length - 1 ? cutAt[i + 1] : END, inn = a - fr(s.start), p = path.join(R, s.file + '.mp4');
  return `<clipitem id="v${i}"><name>${s.file}</name><duration>${fr(s.dur)}</duration>${rate}<start>${a}</start><end>${b}</end><in>${inn}</in><out>${inn + b - a}</out><file id="fv${i}"><name>${s.file}.mp4</name><pathurl>${url(p)}</pathurl>${rate}<media><video><samplecharacteristics><width>1080</width><height>1920</height></samplecharacteristics></video></media></file></clipitem>`; }).join('');
const aclips = ['vo', 'music', 'sfx'].map((n, i) => `<track><clipitem id="a${i}"><name>${n}</name><duration>${END}</duration>${rate}<start>0</start><end>${END}</end><in>0</in><out>${END}</out><file id="fa${i}"><name>${n}.wav</name><pathurl>${url(path.join(J, 'audio', n + '.wav'))}</pathurl>${rate}<media><audio><channelcount>1</channelcount></audio></media></file><sourcetrack><mediatype>audio</mediatype><trackindex>1</trackindex></sourcetrack></clipitem></track>`).join('');
fs.writeFileSync(path.join(out, `${name}_v${v}.xml`), `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE xmeml><xmeml version="4"><sequence id="seq"><name>${name} v${v}</name><duration>${END}</duration>${rate}<media><video><format><samplecharacteristics>${rate}<width>1080</width><height>1920</height><pixelaspectratio>square</pixelaspectratio></samplecharacteristics></format><track>${vclips}</track></video><audio>${aclips}</audio></media></sequence></xmeml>`);
const mb = f => (fs.statSync(f).size / 1048576).toFixed(1) + ' MB';
console.log(`\nfinal  ${final} (${mb(final)})\nphone  ${phone} (${mb(phone)})\nxml    ${path.join(out, `${name}_v${v}.xml`)}\nlength ${TOTAL.toFixed(2)} s`);
