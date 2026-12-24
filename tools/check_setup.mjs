// Resource check. Downloads NOTHING: it only reports what is present and what is missing.
// node tools/check_setup.mjs
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const run = c => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return null; } };
const rows = [];
const add = (name, ok, detail, fix) => rows.push({ name, ok, detail, fix });

const nodeMajor = +process.versions.node.split('.')[0];
add('Node.js >= 18', nodeMajor >= 18, process.versions.node, 'Install Node.js LTS from nodejs.org (~30 MB).');
const ff = run('ffmpeg -version'); add('ffmpeg on PATH', !!ff, ff ? ff.split('\n')[0] : 'not found', 'Install ffmpeg (gyan.dev build on Windows, ~90 MB; brew install ffmpeg on Mac).');
const py = run('python --version') || run('python3 --version'); add('Python 3', !!py, py || 'not found', 'Install Python 3 from python.org (~30 MB).');
const np = run('python -c "import numpy;print(numpy.__version__)"') || run('python3 -c "import numpy;print(numpy.__version__)"');
add('numpy', !!np, np || 'not found', 'pip install numpy (~15 MB).');
const nm = p => fs.existsSync(path.join(ROOT, 'engine', 'node_modules', p, 'package.json'));
const tv = nm('three') ? JSON.parse(fs.readFileSync(path.join(ROOT, 'engine/node_modules/three/package.json'))).version : null;
add('three (engine/node_modules)', tv === '0.187.0', tv || 'not installed', 'cd engine && npm install (three ~30 MB + puppeteer-core ~10 MB; downloads no browser).');
add('puppeteer-core (engine/node_modules)', nm('puppeteer-core'), nm('puppeteer-core') ? 'installed' : 'not installed', 'cd engine && npm install');
const c = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
const browser = c.find(p => fs.existsSync(p));
add('Chrome or Edge (for rendering)', !!browser, browser || 'not found', 'Install Google Chrome or Microsoft Edge, or set BROWSER_PATH.');
let net = run(process.platform === 'win32' ? 'curl -s -o NUL -w "%{http_code}" https://fonts.googleapis.com/css2?family=Montserrat' : 'curl -s -o /dev/null -w "%{http_code}" https://fonts.googleapis.com/css2?family=Montserrat');
add('Internet for Google Fonts', net === '200', net ? 'HTTP ' + net : 'no response', 'Fonts load from Google Fonts at render time; connect to the internet.');

for (const r of rows) console.log(`${r.ok ? 'OK     ' : 'MISSING'}  ${r.name.padEnd(38)} ${r.detail}${r.ok ? '' : '\n         fix: ' + r.fix}`);
const missing = rows.filter(r => !r.ok).length;
console.log(missing ? `\n${missing} item(s) missing. Ask the user before downloading or installing anything.` : '\nAll resources present. Ready to render.');
