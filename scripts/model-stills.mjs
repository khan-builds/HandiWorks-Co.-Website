// Stills of the 3D models. It makes two kinds, both with the site's own model-viewer bundle
// in headless Chrome. Needs Chrome or Chromium on the PATH as google-chrome.
//
// 1. Posters: the still each 3D viewer shows until its model has loaded.
//
//      npm run build
//      node scripts/model-stills.mjs
//      npm run build                    again, so the pages pick the new posters up
//
//    It reads every <model-viewer> in dist/, and for each model and opening view writes one
//    WebP into public/images/posters/, named the way src/components/ModelViewer.astro looks
//    for it (`posterFor` there and here: change the two together). The camera, the light and
//    the shadow are copied from the page's own tag, so a poster is the picture the viewer
//    opens on. Run it again after scripts/step_to_glb.py writes new models, and after a
//    viewer's `orbit` or `fov` changes; then delete the posters nothing asks for any more
//    (the script lists them).
//
//    A poster is 720 px tall and three times as wide as the box the viewer fits its model
//    into, with the model in the middle third: ModelViewer.astro draws it three frames wide
//    and one frame tall, which puts it on the same pixels as the live model at any frame size.
//
// 2. Stills for the page headers that show the hand without a viewer: pass jobs of your own.
//
//      node scripts/model-stills.mjs 'name=model.glb@turn tilt distance@WIDTHxHEIGHT'
//
//    These are transparent PNGs with no shadow, written to screenshots/model-stills/ (git
//    ignores that folder), then cropped, scaled and saved as WebP into public/images/ by hand
//    or with any image tool. The two in use, and the jobs that made them:
//      hand-final-v3.webp    560 px wide   the headers of For teachers and The Kit
//                                          'hand=hand-final-v3.glb@35deg 62deg 105%@1000x1000'
//      finger-final-v3.webp  1040 px wide  the header of Lessons
//                                          'finger=finger-final-v3.glb@150deg 72deg 105%@1400x700'
//    Run them again whenever the models change, and rename the files with the CAD version.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp, rm, readdir, mkdir } from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize, relative } from 'node:path';

import { fileURLToPath } from 'node:url';
const repo = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(repo, 'screenshots', 'model-stills');
const posterDir = join(repo, 'public', 'images', 'posters');
const POSTER_HEIGHT = 720, POSTER_SPAN = 3;
const jobs = process.argv.slice(2);
const dist = join(repo, 'dist');
const BASE = '/HandiWorks-Co.-Website';
const bundle = (await readdir(join(dist, '_astro'))).find((f) => f.startsWith('ModelViewer') && f.endsWith('.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
const page = (src, orbit, w, h, fov) => `<!doctype html><html><body style="margin:0;background:transparent">
<script type="module" src="${BASE}/_astro/${bundle}"></script>
<model-viewer id="mv" src="${BASE}/models/${src}" camera-orbit="${orbit}" field-of-view="${fov}" exposure="1.05" shadow-intensity="0" interaction-prompt="none"
 style="width:${w}px;height:${h}px;background:transparent;--poster-color:transparent"></model-viewer></body></html>`;

/* ---- Posters: what the built pages ask for ---- */

// The same rule as `posterFor` in src/components/ModelViewer.astro.
const posterFor = (model, ...view) =>
  model.replace(/^\/models\//, '/images/posters/').replace(/\.glb$/, '')
  + view.filter(Boolean).map((v) => '--' + v.trim().replace(/%/g, 'pct').replace(/[^a-z0-9.]+/gi, '-')).join('')
  + '.webp';
// The attributes that decide what a viewer opens on. Each poster page repeats them as built.
const LOOK = ['camera-orbit', 'field-of-view', 'camera-target', 'exposure', 'shadow-intensity', 'shadow-softness', 'environment-image', 'tone-mapping'];
async function filesUnder(dir, ending) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    if (entry.isDirectory()) found.push(...await filesUnder(join(dir, entry.name), ending));
    else if (entry.name.endsWith(ending)) found.push(join(dir, entry.name));
  }
  return found;
}
async function postersWanted() {
  const wanted = new Map();
  for (const file of await filesUnder(dist, '.html')) {
    for (const [tag] of (await readFile(file, 'utf8')).matchAll(/<model-viewer\b[^>]*>/g)) {
      const attr = (name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
      const src = attr('src');
      if (!src?.startsWith(BASE + '/models/')) continue;
      const fov = attr('field-of-view');
      const name = posterFor(src.slice(BASE.length), attr('camera-orbit'), fov && `fov${fov}`);
      const look = LOOK.filter((a) => attr(a) !== undefined).map((a) => `${a}="${attr(a)}"`).join(' ');
      if (!wanted.has(name)) wanted.set(name, { src, look, pages: new Set() });
      wanted.get(name).pages.add('/' + relative(dist, dirname(file)));
    }
  }
  return wanted;
}
const posterPage = (src, look) => `<!doctype html><html><body style="margin:0;background:transparent">
<script type="module" src="${BASE}/_astro/${bundle}"></script>
<model-viewer id="mv" src="${src}" ${look} interaction-prompt="none"
 style="display:block;width:${POSTER_HEIGHT}px;height:${POSTER_HEIGHT}px;background:transparent;--poster-color:transparent"></model-viewer></body></html>`;
let current = '';
const server = createServer(async (req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split(/[?#]/)[0]);
  if (url === '/still.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end(current); }
  if (!url.startsWith(BASE + '/')) return res.writeHead(404).end();
  const file = normalize(join(dist, url.slice(BASE.length)));
  try { const body = await readFile(file); res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const chrome = execFileSync('which', ['google-chrome'], { encoding: 'utf8' }).trim();
const profile = await mkdtemp(join(tmpdir(), 'hh-stills-'));
const child = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--password-store=basic', '--no-first-run',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((resolve, reject) => { let log = ''; const t = setTimeout(() => reject(new Error('no chrome')), 40000);
  child.stderr.on('data', (c) => { log += c; const m = log.match(/DevTools listening on (ws:\/\/\S+)/); if (m) { clearTimeout(t); resolve(m[1]); } }); });
const ws = new WebSocket(wsUrl); await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } });
const send = (method, params = {}, sessionId) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params, sessionId })); return new Promise((resolve, reject) => pending.set(i, { resolve, reject })); };
if (jobs.length) await mkdir(outDir, { recursive: true });
try {
  if (!jobs.length) {
    const wanted = await postersWanted();
    for (const [name, { src, look, pages }] of wanted) {
      current = posterPage(src, look);
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const call = (m, p) => send(m, p, sessionId);
      const size = (width) => call('Emulation.setDeviceMetricsOverride', { width, height: POSTER_HEIGHT, deviceScaleFactor: 1, mobile: false });
      const run = async (expression) => {
        const out = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
        if (out.exceptionDetails) throw new Error(`${name}: ${out.exceptionDetails.exception?.description ?? out.exceptionDetails.text}`);
        return out.result.value;
      };
      await size(POSTER_HEIGHT);
      await call('Page.enable');
      await call('Page.navigate', { url: origin + '/still.html' });
      // The viewer fits its model into a box of one shape, whatever the frame: `idealAspect`,
      // its width over its height. In a frame at least that wide the model's size follows the
      // frame's height alone, so a picture POSTER_SPAN boxes wide holds the same view with
      // room at the sides for the shadow and for a model that `orbit` has brought closer.
      let box;
      for (let tries = 0; tries < 40 && !box; tries++) {
        await new Promise((r) => setTimeout(r, 500));
        try {
          box = await run(`(async () => { const mv = document.getElementById('mv'); await customElements.whenDefined('model-viewer');
            customElements.get('model-viewer').minimumRenderScale = 1;
            if (!mv.loaded) await new Promise((r) => mv.addEventListener('load', r, { once: true }));
            const scene = mv[Object.getOwnPropertySymbols(mv).find((s) => s.description === 'scene')];
            return scene.idealAspect; })()`);
        } catch {}
      }
      if (!(box > 0)) throw new Error('no model for ' + name);
      const width = Math.round(POSTER_SPAN * box * POSTER_HEIGHT);
      await size(width);
      const data = await run(`(async () => { const mv = document.getElementById('mv'); mv.style.width = '${width}px';
        await new Promise((r) => setTimeout(r, 1200)); mv.jumpCameraToGoal(); await new Promise((r) => setTimeout(r, 1800));
        const shown = mv.getBoundingClientRect(); if (Math.round(shown.width) !== ${width} || Math.round(shown.height) !== ${POSTER_HEIGHT}) throw new Error('the viewer is ' + shown.width + ' x ' + shown.height);
        return mv.toDataURL('image/webp', 0.9); })()`);
      if (!data?.startsWith('data:image/webp')) throw new Error('no image for ' + name);
      const file = join(repo, 'public', name);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, Buffer.from(data.split(',')[1], 'base64'));
      console.log('wrote', relative(repo, file), `${width} x ${POSTER_HEIGHT}`, 'for', [...pages].join(', '));
      await send('Target.closeTarget', { targetId });
    }
    // A poster no page asks for is a leftover from an older view.
    const known = new Set(wanted.keys());
    for (const file of await filesUnder(posterDir, '.webp')) {
      if (!known.has('/' + relative(join(repo, 'public'), file))) console.log('not used by any page, delete it:', relative(repo, file));
    }
  }
  for (const job of jobs) {
    const [name, rest] = job.split('=');
    const [src, orbit, size, fov = '30deg'] = rest.split('@');
    const [w, h] = size.split('x').map(Number);
    current = page(src, orbit, w, h, fov);
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const call = (m, p) => send(m, p, sessionId);
    await call('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: false });
    await call('Page.enable');
    await call('Page.navigate', { url: origin + '/still.html' });
    const expr = `(async () => { const mv = document.getElementById('mv'); await customElements.whenDefined('model-viewer');
      if (!mv.loaded) await new Promise((r) => mv.addEventListener('load', r, { once: true }));
      mv.jumpCameraToGoal(); await new Promise((r) => setTimeout(r, 1500)); return mv.toDataURL('image/png'); })()`;
    let data;
    for (let tries = 0; tries < 20 && !data; tries++) {
      await new Promise((r) => setTimeout(r, 500));
      try { const out = await call('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); data = out.result?.value; } catch {}
    }
    if (!data || !data.startsWith('data:image/png')) throw new Error('no image for ' + name);
    await writeFile(join(outDir, name + '.png'), Buffer.from(data.split(',')[1], 'base64'));
    console.log('wrote', name);
    await send('Target.closeTarget', { targetId });
  }
} finally { ws.close(); child.kill(); server.close(); await new Promise((r) => setTimeout(r, 400)); await rm(profile, { recursive: true, force: true }).catch(() => {}); }
