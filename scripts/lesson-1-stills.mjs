// Flat stills of Lesson 1's five step models, for the labelled figures in the CAD part.
//
//   npm run build
//   node scripts/lesson-1-stills.mjs
//
// Each still is one step model (public/models/lesson-1/*.glb) seen square from the side, with
// no perspective to speak of, drawn by the site's own model-viewer bundle in headless Chrome:
// the same colours and light as the model the reader turns. It is written as a WebP with a
// clear background to public/images/lesson-1/.
//
// A still covers an exact part of the finger, given in STILLS below in millimetres in the
// finger's own frame: x from the rear face of the housing toward the fingertip, z up (the
// side the links are on). src/components/StepFigure.astro is given the same numbers (`view`),
// and places its labels and sizes in those millimetres. Change the two together.
//
// Run it again whenever scripts/finger_steps.py writes new step models.
// Needs Chrome or Chromium on the PATH as google-chrome.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp, rm, readdir, mkdir } from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(repo, 'public', 'images', 'lesson-1');
const dist = join(repo, 'dist');
const BASE = '/HandiWorks-Co.-Website';

// name, model, and the part of the finger the still covers: [x0, x1] and [z0, z1] in mm.
// `px` is the still's width in pixels, twice the widest it is shown.
// The models of steps 3 and 4 stop at a flat cut (188 and 244 mm, scripts/finger_steps.py), so
// their stills leave 12 mm clear beyond it: with less, the cut reads as the picture's own edge.
const STILLS = [
  { name: 'step-1-base', model: '01-base.glb', x: [-4, 70], z: [-19, 19], px: 1036 },
  { name: 'step-2-drive-bar', model: '02-drive.glb', x: [-4, 135], z: [-19, 34], px: 1112 },
  { name: 'step-3-first-joints', model: '03-first-joints.glb', x: [-4, 200], z: [-19, 34], px: 1224 },
  { name: 'step-4-links', model: '04-links.glb', x: [-4, 256], z: [-19, 34], px: 1300 },
  { name: 'step-5-finished-finger', model: '05-finished-finger.glb', x: [-4, 295], z: [-19, 34], px: 1316 },
];
// The finger's middle plane in the models, mm: the step models keep the place the finger has
// in the hand (scripts/finger_steps.py), 18.3 mm off the hand's own axis.
const Y_MID = 18.3;
// The camera stands this far off, in metres, and looks through a very narrow angle, so a part
// nearer the camera is drawn no larger than one further away (under 0.5% across the finger).
const DISTANCE = 4;
const QUALITY = 0.9;

// The model stands up in its file: finger frame (x, y, z) is the viewer's (x, z, -y), in metres.
const at = (x, z, y = Y_MID) => `${x / 1000}m ${z / 1000}m ${-y / 1000}m`;

const bundle = (await readdir(join(dist, '_astro'))).find((f) => f.startsWith('ModelViewer') && f.endsWith('.js'));
if (!bundle) throw new Error('dist/ has no model-viewer bundle. Run `npm run build` first.');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };

function page(still, w, h) {
  const [x0, x1] = still.x, [z0, z1] = still.z;
  const fov = (2 * Math.atan((z1 - z0) / 2000 / DISTANCE) * 180) / Math.PI * 1.25; // a quarter more than the still needs: it is cropped after
  return `<!doctype html><html><body style="margin:0;background:transparent">
<script type="module" src="${BASE}/_astro/${bundle}"></script>
<model-viewer id="mv" src="${BASE}/models/lesson-1/${still.model}"
 camera-target="${at((x0 + x1) / 2, (z0 + z1) / 2)}" camera-orbit="0deg 90deg ${DISTANCE}m"
 min-camera-orbit="auto auto 0m" max-camera-orbit="auto auto ${DISTANCE * 2}m"
 field-of-view="${fov}deg" min-field-of-view="0.01deg" max-field-of-view="45deg"
 exposure="1.05" shadow-intensity="0" interaction-prompt="none"
 style="width:${w}px;height:${h}px;background:transparent;--poster-color:transparent">
 <span slot="hotspot-a" data-position="${at(x0, z0)}"></span>
 <span slot="hotspot-b" data-position="${at(x1, z1)}"></span>
</model-viewer></body></html>`;
}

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
const profile = await mkdtemp(join(tmpdir(), 'hh-lesson-stills-'));
const child = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--password-store=basic', '--no-first-run',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((resolve, reject) => {
  let log = ''; const t = setTimeout(() => reject(new Error('Chrome did not start')), 40000);
  child.stderr.on('data', (c) => { log += c; const m = log.match(/DevTools listening on (ws:\/\/\S+)/); if (m) { clearTimeout(t); resolve(m[1]); } });
});
const ws = new WebSocket(wsUrl); await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } });
const send = (method, params = {}, sessionId) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params, sessionId })); return new Promise((resolve, reject) => pending.set(i, { resolve, reject })); };

await mkdir(outDir, { recursive: true });
try {
  for (const still of STILLS) {
    const [x0, x1] = still.x, [z0, z1] = still.z;
    const outW = still.px, outH = Math.round((still.px * (z1 - z0)) / (x1 - x0));
    // The viewer's own picture is taken a little larger than the still, then cropped to the
    // two corner marks, so the still covers exactly the millimetres asked for.
    const w = Math.ceil(outW / 2 * 1.3), h = Math.ceil(outH / 2 * 1.3);
    current = page(still, w, h);
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const call = (m, p) => send(m, p, sessionId);
    await call('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: false });
    await call('Page.enable');
    await call('Page.navigate', { url: origin + '/still.html' });
    const expr = `(async () => { const mv = document.getElementById('mv'); await customElements.whenDefined('model-viewer');
      if (!mv.loaded) await new Promise((r) => mv.addEventListener('load', r, { once: true }));
      mv.jumpCameraToGoal(); await new Promise((r) => setTimeout(r, 1500));
      const a = mv.queryHotspot('hotspot-a').canvasPosition, b = mv.queryHotspot('hotspot-b').canvasPosition;
      const img = new Image(); img.src = mv.toDataURL('image/png'); await img.decode();
      const k = img.width / mv.clientWidth;
      const sx = a.x * k, sy = b.y * k, sw = (b.x - a.x) * k, sh = (a.y - b.y) * k;
      const c = document.createElement('canvas'); c.width = ${outW}; c.height = ${outH};
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      const o = mv.getCameraOrbit();
      return JSON.stringify({ data: c.toDataURL('image/webp', ${QUALITY}), crop: [sx, sy, sw, sh].map((v) => Math.round(v)), from: [img.width, img.height],
        radius: o.radius, fov: mv.getFieldOfView() }); })()`;
    let out;
    for (let tries = 0; tries < 20 && !out; tries++) {
      await new Promise((r) => setTimeout(r, 500));
      try { const got = await call('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (got.result?.value) out = JSON.parse(got.result.value); } catch {}
    }
    if (!out || !out.data.startsWith('data:image/webp')) throw new Error('no image for ' + still.name);
    if (Math.abs(out.radius - DISTANCE) > 0.01) throw new Error(`${still.name}: the camera stands ${out.radius} m off, not ${DISTANCE}`);
    const [sx, sy, sw, sh] = out.crop;
    if (sx < 0 || sy < 0 || sx + sw > out.from[0] || sy + sh > out.from[1]) throw new Error(`${still.name}: the crop ${out.crop} runs off the ${out.from} picture`);
    const bytes = Buffer.from(out.data.split(',')[1], 'base64');
    await writeFile(join(outDir, still.name + '.webp'), bytes);
    console.log(`${still.name}.webp  ${outW} x ${outH} px, ${(bytes.length / 1000).toFixed(0)} kB  covers x ${x0} to ${x1} mm, z ${z0} to ${z1} mm  (${(outW / (x1 - x0)).toFixed(2)} px per mm)`);
    await send('Target.closeTarget', { targetId });
  }
} finally { ws.close(); child.kill(); server.close(); await new Promise((r) => setTimeout(r, 400)); await rm(profile, { recursive: true, force: true }).catch(() => {}); }
