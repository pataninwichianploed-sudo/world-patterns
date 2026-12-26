// Drives the installed Chrome over its own protocol, so no packages are needed.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const places = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'];
export async function open(width, height) {
  const exe = places.find(p => p && fs.existsSync(p));
  if (!exe) throw new Error('Chrome not found. Set CHROME to its path.');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wp-'));
  const child = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const url = await new Promise((ok, no) => { let t = ''; const k = setTimeout(() => no(new Error('Chrome did not start')), 20000); child.stderr.on('data', b => { t += b; const m = t.match(/ws:\/\/\S+/); if (m) { clearTimeout(k); ok(m[0]); } }); });
  const ws = new WebSocket(url); await new Promise(ok => ws.onopen = ok);
  let id = 0; const wait = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (wait.has(m.id)) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } };
  let sessionId; const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  sessionId = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId;
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  const run = async expression => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
  return {
    send, run,
    html: async h => { const { frameTree } = await send('Page.getFrameTree'); await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: h }); await run('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))'); },
    shot: async (type = 'png') => Buffer.from((await send('Page.captureScreenshot', { format: type })).data, 'base64'),
    close: async () => { await send('Browser.close').catch(() => {}); ws.close(); await new Promise(ok => { child.exitCode !== null ? ok() : child.once('exit', ok); setTimeout(ok, 3000); }); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} },
  };
}
