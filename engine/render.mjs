// Deterministic frame renderer: local static server + an installed Chrome/Edge (via puppeteer-core) + ffmpeg.
// node engine/render.mjs <shot> [--stills 0,2.5] [--out file.mp4] [--dur s] [--caps jobs/<job>/captions.json --offset s] [--from s --to s]
//   <shot> = "test01" (engine/shots/test01.js) or "jobs/<job>/shots/<name>" (no .js)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(ROOT, '../characters/kit.js');
const JOBS = path.resolve(ROOT, '../jobs');

// browser: BROWSER_PATH env, else the first installed Edge / Chrome / Chromium
const CANDIDATES = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
].filter(Boolean);
export const BROWSER = CANDIDATES.find(p => { try { return fs.existsSync(p); } catch { return false; } });

const args = process.argv.slice(2); const shot = args[0] || 'test01';
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
if (!BROWSER) { console.error('No Chrome/Edge found. Set BROWSER_PATH to a Chromium-based browser.'); process.exit(1); }
const OUT = opt('out') || path.resolve(ROOT, `../renders/${path.basename(shot)}.mp4`);
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = p === '/kit.js' ? KIT : p.startsWith('/jobs/') ? path.join(JOBS, p.slice(6)) : path.join(ROOT, p);
  if (!f.startsWith(ROOT) && !f.startsWith(JOBS) && f !== KIT) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const gpu = process.platform === 'win32' ? ['--use-angle=d3d11'] : process.platform === 'darwin' ? ['--use-angle=metal'] : ['--use-gl=angle'];
const browser = await puppeteer.launch({
  executablePath: BROWSER, headless: 'new',
  args: [...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), '--enable-gpu', ...gpu, '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--window-size=1080,1920', '--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width: 1080, height: 1920, deviceScaleFactor: 1 }
});
const page = await browser.newPage();
page.on('console', m => { if (m.type() === 'error') console.log('[page]', m.text()); });
let ready = false; page.on('pageerror', async e => { console.log('[pageerror]', e.message); if (!ready) { await browser.close(); process.exit(1); } }); // a broken shot fails at once instead of waiting 2 minutes
const q = `shot=${shot}${opt('q') ? '&' + opt('q') : ''}${opt('dur') ? '&dur=' + opt('dur') : ''}${opt('caps') ? '&caps=' + opt('caps') + '&offset=' + (opt('offset') || 0) : ''}`;
await page.goto(`http://127.0.0.1:${port}/index.html?${q}`, { waitUntil: 'networkidle0', timeout: 120000 });
await page.waitForFunction('window.__ready === true', { timeout: 120000 }); ready = true;
const info = await page.evaluate(() => ({ ...window.SHOT, gl: (() => { const g = document.querySelector('canvas').getContext('webgl2'); const d = g.getExtension('WEBGL_debug_renderer_info'); return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : '?'; })() }));
console.log('shot', shot, info);

const stills = opt('stills');
if (stills) {
  for (const s of stills.split(',').map(Number)) {
    await page.evaluate(t => window.renderFrame(t), s);
    const f = path.resolve(ROOT, `../renders/${path.basename(shot)}_${s.toFixed(2)}.jpg`); fs.mkdirSync(path.dirname(f), { recursive: true });
    await page.screenshot({ path: f, type: 'jpeg', quality: 92 }); console.log('still', f);
  }
} else {
  const fps = info.fps, from = +(opt('from') || 0), to = +(opt('to') || info.duration);
  const n = Math.round((to - from) * fps);
  const ff = spawn('ffmpeg', ['-hide_banner', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.renderFrame(t), from + i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 30 === 0) console.log(`frame ${i}/${n}  ${((Date.now() - t0) / (i + 1)).toFixed(0)} ms/frame`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('wrote', OUT);
}
await browser.close(); server.close();
