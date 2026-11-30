// The still of the homepage hand's first frame.
//
//   node scripts/homepage-still.mjs           draw it and write it into index.html
//   node scripts/homepage-still.mjs --look    draw it and say what it would write, change nothing
//
// What it is for. The homepage draws its hand with a script that takes a third of a second or
// more to start. Until its first frame is drawn, a picture of that frame stands in the stage:
// the closed hand the page opens on. The picture is the <img class="hand-still"> tag in
// index.html, with the image inside the tag itself, so it is there at the first paint.
//
// When to run it. Whenever the first frame changes: after scripts/hand_motion.py writes a new
// hand, after a change to the hand's colours (SCHEME), to the view the page opens on
// (OFFER_VIEW), to the story's first moves or to the first row of STAGE_BOX. If the still is
// stale, the hand visibly changes shape or colour a moment after the page appears.
//
// What it writes. Only that one tag in index.html: its src, width and height. It needs no
// build: it serves index.html, with public/ beside it for the font, to headless Chrome
// (1440 x 900, one and a half device pixels to a px), holds the story at step 0, and cuts the
// hand's canvas to the box of STAGE_BOX's first row, the box the page fits the first frame
// by. The stylesheet lays the still out by that same box (.hand-still), which is what puts it
// on the same pixels as the drawn hand at every window size. Saved as WebP, 1032 x 685 px
// and about 40 KB.
//
// It reads the hand script's own names (render, schedule, shown, opening, FIRST, CLEAR, canvas,
// ROOM, STAGE_BOX). If one is renamed, this stops and says which. Afterwards run
// `node scripts/check-homepage.mjs`, and look at the homepage once with the network slowed.
//
// Needs Chrome or Chromium (set CHROME to its path if it is not found).

import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const homepage = fileURLToPath(new URL('../index.html', import.meta.url));
const assets = fileURLToPath(new URL('../public/', import.meta.url));
const TYPES = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' };
const WINDOW = { width: 1440, height: 900, deviceScaleFactor: 1.5 };
const QUALITY = 0.8;
const TAG = /<img class="hand-still"[^>]*>/;
const look = process.argv.includes('--look');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try {
      return execFileSync('which', [name], { encoding: 'utf8' }).trim();
    } catch {}
  }
  throw new Error('Chrome not found. Install it or set CHROME=/path/to/chrome.');
}

const html = await readFile(homepage, 'utf8');
if (!TAG.test(html)) throw new Error('index.html has no <img class="hand-still"> tag for the still to go into.');

// The homepage at /, and public/ beside it, as on the site. The page needs its font: the
// words' column is measured to find the hand's room, and another font makes another room.
const server = createServer(async (request, response) => {
  const path = decodeURIComponent((request.url ?? '/').split(/[?#]/)[0]);
  const file = path === '/' ? homepage : normalize(join(assets, path));
  if (path !== '/' && !file.startsWith(assets)) return response.writeHead(403).end();
  try {
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404).end('not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

// Headless Chrome with software WebGL, so the hand draws on a machine with no display.
const profile = await mkdtemp(join(tmpdir(), 'helpinghand-still-'));
const chrome = spawn(findChrome(), [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--password-store=basic',
  '--no-first-run', '--hide-scrollbars', '--mute-audio', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

let still;
try {
  const wsUrl = await new Promise((resolve, reject) => {
    let log = '';
    const timer = setTimeout(() => reject(new Error('Chrome did not start within 40 s')), 40_000);
    chrome.stderr.on('data', (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    chrome.on('exit', () => reject(new Error('Chrome exited before it was ready')));
  });

  // A minimal Chrome DevTools Protocol client over Node's built-in WebSocket.
  const socket = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', () => reject(new Error('Cannot reach Chrome')), { once: true });
  });
  let nextId = 0;
  const waiting = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    const asked = waiting.get(message.id);
    if (!asked) return;
    waiting.delete(message.id);
    if (message.error) asked.reject(new Error(message.error.message));
    else asked.resolve(message.result);
  });
  const send = (method, params = {}, sessionId) => {
    const id = ++nextId;
    socket.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((resolve, reject) => waiting.set(id, { resolve, reject }));
  };

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (exceptionDetails) {
      throw new Error(`The homepage's script did not answer as expected: ${exceptionDetails.exception?.description?.split('\n')[0] ?? exceptionDetails.text}`);
    }
    return result.value;
  };
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { ...WINDOW, mobile: false });
  await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });

  // Wait until the hand can be drawn.
  let ready = false;
  for (let tries = 0; tries < 100 && !ready; tries++) {
    await sleep(200);
    ready = await evaluate(`typeof handView !== 'undefined' && !!handView`).catch(() => false);
  }
  if (!ready) throw new Error('The hand was not drawn within 20 s. Does index.html open in Chrome?');

  // Hold the story at step 0, draw that frame, and cut it to the box the page fits it by. The
  // words are measured again once the font is in. The canvas has to be read in the same
  // breath as it is drawn: a WebGL canvas is emptied once the browser has shown it.
  still = await evaluate(`document.fonts.ready.then(() => {
    if (!document.fonts.check('700 38px Inter')) throw new Error('the page font did not load');
    schedule = () => {};
    shown = FIRST; speed = 0; sought = 0; apart = 0; opening = { since: 0 }; CLEAR = null;
    render(0);
    const dots = canvas.width / canvas.getBoundingClientRect().width;
    const [, base, across, down] = ROOM.rows[0], [step, left, right, up, low] = STAGE_BOX[0];
    if (step !== 0) throw new Error('STAGE_BOX no longer starts at step 0');
    const x = Math.round((across + left * base) * dots), y = Math.round((down + up * base) * dots);
    const width = Math.round((right - left) * base * dots), height = Math.round((low - up) * base * dots);
    const cut = document.createElement('canvas');
    cut.width = width; cut.height = height;
    cut.getContext('2d').drawImage(canvas, x, y, width, height, 0, 0, width, height);
    const drawn = cut.getContext('2d').getImageData(0, 0, width, height).data;
    let inked = 0;
    for (let i = 3; i < drawn.length; i += 4) if (drawn[i] > 24) inked++;
    return { src: cut.toDataURL('image/webp', ${QUALITY}), width, height, inked: inked / (width * height), step: START + (LENGTH - START) * shown };
  })`);
} finally {
  server.close();
  chrome.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}

if (!still.src.startsWith('data:image/webp;base64,')) throw new Error('This Chrome did not save the picture as WebP.');
if (Math.abs(still.step) > 0.5) throw new Error(`The story was held at step ${Math.round(still.step)}, not at step 0.`);
if (still.inked < 0.1) throw new Error('The picture came out almost empty: the hand was not drawn into it.');

const tag = `<img class="hand-still" alt="" width="${still.width}" height="${still.height}" src="${still.src}" />`;
const bytes = Math.round((still.src.length - 'data:image/webp;base64,'.length) * 3 / 4);
const summary = `${still.width} x ${still.height} px, ${Math.round(bytes / 1024)} KB, the hand on ${Math.round(still.inked * 100)}% of it`;
if (html.match(TAG)[0] === tag) console.log(`index.html already holds this still (${summary}).`);
else if (look) console.log(`The still would change (${summary}). Run without --look to write it.`);
else {
  await writeFile(homepage, html.replace(TAG, () => tag));
  console.log(`Wrote the still into index.html (${summary}).`);
}
