/** The simulator page: seven guided steps for Lesson 1, from a see-saw to the finger of the hand.

    Each step is one small machine the student moves (steps.ts, finger.ts), one thing to change
    about it, a sentence on what to notice and one question. This file draws the machine,
    follows the pointer, plays the motion and marks the answers. Nothing is saved: a reload
    starts again.

    How it moves. Nothing on the stage jumps. A step has a place it is asked to be (`inputs`,
    `settings`) and a lag behind that place, which a spring brings to nothing. A drag passes
    straight through, so the handle stays under the pointer. A jump goes into the lag, and the
    spring carries the drawing there: a press away from the handle, a click on a slider's
    track, a choice button, a step opening for the first time. Let go while moving and it
    coasts. Play eases in and out. One loop draws all of it, once a frame at most, into
    elements that are kept and moved, not made again. The keys are not eased: an arrow key on
    a slider or Enter on a button changes things at once. With "reduce motion" set, everything
    is at once, as it was before 2026-11-29. */
import { CARRIAGE, FRAME, SEGMENT_1, SEGMENT_2, SEGMENT_3, STEPS, type Point, type Step } from './steps';
import { fingerStep, litShare } from './finger';
import { NO_TURN, SIDE_ON, extent, loadHand, startHandView, type Pose, type Shade } from '../hand/view';

const root = document.querySelector<HTMLElement>('[data-sim]')!;
const one = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));
const round360 = (degrees: number) => ((degrees % 360) + 360) % 360;

/** The last step is the hand's own finger. It is built when the hand's data arrives. */
const FINGER = STEPS.length;
const steps: (Step | null)[] = [...STEPS, null];
const inputs = STEPS.map((step) => step.input.start).concat(35);
const settings = STEPS.map((step) => step.setting?.start ?? 0).concat(1);
const done = steps.map(() => false);
const seen = steps.map(() => false);
let at = 0;
let playing = false;

// ---- the motion: where the step is asked to be, and how far behind the drawing is ----
type Lag = { x: number; v: number };
const lagIn: Lag = { x: 0, v: 0 }, lagSet: Lag = { x: 0, v: 0 };
/** For a step with choices: how far each choice's share is from where it is going. */
let lagMix: Lag[] = [];
/** A spring's length in seconds, as Apple gives it, with no bounce: stiffness (2π / length)².
    FOLLOW catches the drawing up with a jump of the pointer or a slider. MORPH is for a change
    worth watching: one linkage growing into another, a step gliding into place. */
const FOLLOW = 0.25, MORPH = 0.5;
let lagInTime = FOLLOW, lagSetTime = FOLLOW;
/** One frame of a spring bringing a lag to nothing. True while it still has some way to go. */
function settle(lag: Lag, dt: number, time: number, tiny: number): boolean {
  if (!lag.x && !lag.v) return false;
  const w = (2 * Math.PI) / time, fade = Math.exp(-w * dt), c = lag.v + w * lag.x;
  const x = (lag.x + c * dt) * fade;
  lag.v = (lag.v - w * c * dt) * fade;
  lag.x = x;
  if (Math.abs(lag.x) < tiny && Math.abs(lag.v) < tiny * w) lag.x = lag.v = 0;
  return true;
}
/** From one place of the moving part to another: the short way, where the part goes round. */
function gap(to: number, from: number): number {
  const d = to - from;
  return steps[at]?.input.round ? round360(d + 180) - 180 : d;
}
/** What is drawn this frame: the moving part's place and the setting, each with its lag, and
    for a step with choices how much of each choice is showing. */
function shown(step: Step): [number, number, number[]?] {
  const { min, max, round } = step.input, place = inputs[at] + lagIn.x;
  const shares = step.setting?.choices?.map((_, i) => clamp(Number(i + 1 === settings[at]) + (lagMix[i]?.x ?? 0), 0, 1));
  return [round ? round360(place) : clamp(place, min, max), settings[at] + lagSet.x, shares];
}

let rate = 0;        // how fast Play runs, 0 to 1: it eases in and out
let phase = 0;       // where an out-and-back Play is in its swing
let steady = false;  // true while `phase` still says where the part is
let coast = 0;       // the part's speed after a flick, in its own units a second
let frame = 0, before = 0;
function wake() {
  if (frame) return;
  before = performance.now();
  frame = requestAnimationFrame(tick);
}
function tick(now: number) {
  frame = 0;
  const step = steps[at];
  if (!step) return;
  const dt = clamp((now - before) / 1000, 0, 0.05);
  before = now;
  const { min, max, round } = step.input, span = max - min;
  let busy = false;
  rate = calm.matches ? Number(playing) : rate + (Number(playing) - rate) * (1 - Math.exp(-dt / 0.08));
  if (!playing && rate < 0.01) rate = 0;
  if (rate > 0) {
    if (round) inputs[at] = (inputs[at] + 75 * rate * dt) % 360;   // round and round, a turn in about five seconds
    else {
      phase += (rate * dt * 2 * Math.PI) / 3.6;   // out and back in 3.6 seconds
      inputs[at] = (min + max) / 2 + (span / 2) * Math.sin(phase);
    }
    busy = true;
  }
  if (coast) {
    let to = inputs[at] + coast * dt;
    if (round) to = round360(to);
    else if (to <= min || to >= max) { to = clamp(to, min, max); coast = 0; }   // it stops at its end
    inputs[at] = to;
    steady = false;
    coast *= Math.exp(-dt / (round ? 0.35 : 0.2));   // a crank spins on for a while; a part with two ends settles sooner
    if (Math.abs(coast) < 0.05 * span) coast = 0;
    busy = true;
  }
  if (busy) range.value = String(inputs[at]);
  busy = settle(lagIn, dt, lagInTime, span * 1e-4) || busy;
  busy = settle(lagSet, dt, lagSetTime, step.setting ? (step.setting.max - step.setting.min) * 1e-4 : 1e-4) || busy;
  for (const lag of lagMix) busy = settle(lag, dt, lagSetTime, 1e-3) || busy;
  paint();
  if (busy || playing) frame = requestAnimationFrame(tick);
}

/** Ask the moving part to be somewhere. With `glide` the drawing stays where it is and the
    spring takes it there; without, it is there on the next frame. */
function aim(value: number, glide: boolean) {
  const step = steps[at];
  if (!step) return;
  const { min, max, round } = step.input;
  const to = round && value !== max ? round360(value) : clamp(value, min, max);
  if (glide && !calm.matches) { lagIn.x += gap(inputs[at], to); lagInTime = FOLLOW; }
  inputs[at] = to;
  range.value = String(to);
  steady = false;
  wake();
}

// ---- the drawing ----
// The stage's elements are kept from frame to frame and only their numbers change, so the
// handle can answer the pointer with a transition and a frame costs a few attributes.
const svg = one<SVGSVGElement>('[data-stage]');
const SVG = 'http://www.w3.org/2000/svg';
type Mark = [tag: string, attributes: Record<string, string>, text?: string];
type Kept = Element & { was?: Record<string, string> };
const marks = svg.appendChild(document.createElementNS(SVG, 'g'));
const handle = svg.appendChild(document.createElementNS(SVG, 'circle'));
const labels = svg.appendChild(document.createElementNS(SVG, 'g'));
handle.setAttribute('class', 'sim-handle');
function keep(group: Element, list: Mark[]) {
  for (let i = 0; i < list.length; i++) {
    const [tag, attributes, text] = list[i];
    let el = group.children[i] as Kept | undefined;
    if (!el || el.localName !== tag) {
      const made: Kept = document.createElementNS(SVG, tag);
      if (el) group.replaceChild(made, el); else group.appendChild(made);
      el = made;
    }
    const was = (el.was ??= {});
    for (const name in attributes) if (was[name] !== attributes[name]) el.setAttribute(name, (was[name] = attributes[name]));
    for (const name in was) if (!(name in attributes)) { el.removeAttribute(name); delete was[name]; }
    if (text !== undefined && el.textContent !== text) el.textContent = text;
  }
  while (group.children.length > list.length) group.lastElementChild!.remove();
}
const n = (value: number) => String(Math.round(value * 100) / 100);
const point = ([x, y]: Point) => `${n(x)},${n(-y)}`;
let stageWidth = svg.clientWidth || 600, stageHeight = svg.clientHeight || 400;
function paint() {
  const step = steps[at];
  if (!step) return;
  const [input, setting, shares] = shown(step);
  const d = step.draw(input, setting, shares);
  const [x, y, w, h] = step.window, k = w / 600;   // every step is drawn as if its window were 600 wide
  const box = `${x} ${-(y + h)} ${w} ${h}`;
  if (svg.getAttribute('viewBox') !== box) svg.setAttribute('viewBox', box);
  const list: Mark[] = [];
  for (const trace of d.traces ?? []) list.push(['polyline', { class: 'sim-trace', 'stroke-width': n(1.5 * k), 'stroke-dasharray': `${5 * k} ${6 * k}`, points: trace.map(point).join(' ') }]);
  for (const bar of d.bars) {
    const points = bar.points.map(point).join(' ');
    if (bar.faint) list.push(['polyline', { class: 'sim-frame', stroke: bar.colour, 'stroke-width': n(4 * k), 'stroke-dasharray': `${2 * k} ${9 * k}`, points }]);
    // What a lift carries: a box in the site's lime (the page's styles colour it).
    else if (bar.load) list.push(['polygon', { class: 'sim-load', 'stroke-width': n(3 * k), 'stroke-linejoin': 'round', points }]);
    // Under each bar goes a slightly wider line in the stage's navy. Where one bar crosses
    // another, that line is the gap that keeps the two apart.
    else if (bar.closed) list.push(['polygon', { class: 'sim-under', 'stroke-width': n(10 * k), points }], ['polygon', { fill: bar.colour, 'fill-opacity': '0.4', stroke: bar.colour, 'stroke-width': n(7 * k), 'stroke-linejoin': 'round', points }]);
    // A rod is an outline: its colour, and inside it the stage's navy again.
    else if (bar.hollow) list.push(['polyline', { class: 'sim-under', 'stroke-width': n(15.5 * k), points }], ['polyline', { fill: 'none', stroke: bar.colour, 'stroke-width': n(13 * k), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', points }], ['polyline', { class: 'sim-hollow', 'stroke-width': n(7.5 * k), points }]);
    else list.push(['polyline', { class: 'sim-under', 'stroke-width': n(15 * k), points }], ['polyline', { fill: 'none', stroke: bar.colour, 'stroke-width': n(12 * k), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', points }]);
  }
  for (const [px, py] of d.joints) list.push(['circle', { class: 'sim-joint', cx: n(px), cy: n(-py), r: n(5 * k), 'stroke-width': n(2.5 * k) }]);
  for (const [px, py] of d.fixed) list.push(['circle', { class: 'sim-fixed', cx: n(px), cy: n(-py), r: n(8 * k) }], ['circle', { class: 'sim-fixed-eye', cx: n(px), cy: n(-py), r: n(2.6 * k) }]);
  keep(marks, list);
  handle.setAttribute('cx', n(d.handle[0]));
  handle.setAttribute('cy', n(-d.handle[1]));
  handle.setAttribute('r', n(15 * k));
  handle.setAttribute('stroke-width', n(2.5 * k));
  // Labels keep one size on the screen, 13 px, however small the stage is. The window is fitted
  // inside the stage, so one that is taller than the stage's 3 to 2 is scaled by its height.
  const size = 13 / Math.min(stageWidth / w, stageHeight / h), type = n(size);
  // A label that would cross the window's left or right edge is brought back inside it. On a
  // phone's small stage a readout with its unit is a large share of the width. (A letter of
  // the labels' font is about 0.61 of its size wide.)
  const inside = (label: NonNullable<typeof d.labels>[number]) => {
    const wide = label.text.length * 0.61 * size, anchor = label.anchor ?? 'start';
    const left = label.at[0] - (anchor === 'middle' ? wide / 2 : anchor === 'end' ? wide : 0);
    return label.at[0] + clamp(left, x + size / 2, Math.max(x + size / 2, x + w - size / 2 - wide)) - left;
  };
  keep(labels, (d.labels ?? []).map((label) => ['text', { class: 'sim-label', x: n(inside(label)), y: n(-label.at[1]), 'font-size': type, 'text-anchor': label.anchor ?? 'start' }, label.text]));
  tell(range, inputs[at], step.input.text);
  fill(range, inputs[at]);
  if (step.setting && !step.setting.choices) { tell(settingRange, settings[at], step.setting.text); fill(settingRange, settings[at]); }
  if (at === FINGER && shares) paintFinger(input, shares);
}
new ResizeObserver(() => { stageWidth = svg.clientWidth || 600; stageHeight = svg.clientHeight || 400; paint(); }).observe(svg);
/** A slider's value in words, for a screen reader: what the step says of it, or else the
    number rounded (the sliders are not held to steps, so the bare value is a long decimal). */
function tell(input: HTMLInputElement, value: number, text?: (value: number) => string) {
  const words = text ? text(value) : String(Math.round(value));
  if (input.getAttribute('aria-valuetext') !== words) input.setAttribute('aria-valuetext', words);
}

/** How far along its track a slider is, 0 to 1, for the page's styles: the track is filled up
    to the thumb. */
function fill(input: HTMLInputElement & { filled?: string }, value: number) {
  const min = Number(input.min), max = Number(input.max);
  const share = max > min ? String(Math.round(clamp((value - min) / (max - min), 0, 1) * 1000) / 1000) : '0';
  if (input.filled !== share) input.style.setProperty('--share', (input.filled = share));
}

// ---- the real finger, beside its drawing in the last step ----
const fingerBox = one<HTMLElement>('[data-three]');
const fingerCanvas = one<HTMLCanvasElement>('[data-finger]');
let finger: { draw(pose: Pose, yaw: number, pitch: number, tilt: number[], shade?: Shade): void } | null = null;
// The 3D finger sits on the same navy as the drawing above it and wears the drawing's colours,
// not the hand's own: each link the colour its bar has above, so the two read as one thing. A
// rod cannot be an outline in 3D, so the rods are a sky deep enough to tell from the segments.
const tone = (hex: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
const ROD_3D = tone('#3f97d6'), UNLIT = tone('#34509a');
const WEARS: Record<string, [number, number, number]> = { frame: tone(FRAME), carriage: tone(CARRIAGE), link: ROD_3D, P: tone(SEGMENT_1), Q: ROD_3D, S: tone(SEGMENT_2), R: ROD_3D, T: tone(SEGMENT_3) };
function paintFinger(travel: number, shares: number[]) {
  if (!finger) return;
  // The housing is the frame the two fixed pins sit in. A part that is not lit sinks toward the
  // stage's navy, and part way there while one stage fades into the next.
  const shade: Shade = (part) => {
    const link = part.endsWith(':module') ? 'frame' : part.split(':')[1], lit = litShare(link, shares), own = WEARS[link] ?? WEARS.frame;
    return [UNLIT[0] + (own[0] - UNLIT[0]) * lit, UNLIT[1] + (own[1] - UNLIT[1]) * lit, UNLIT[2] + (own[2] - UNLIT[2]) * lit];
  };
  finger.draw({ fingers: [0, 0, travel / 100, 0], thumbCurl: 0, thumbSwing: 0 }, 0.34, -0.2, NO_TURN, shade);
}

// ---- things that come in: a fade and a small rise, in the site's own easing ----
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';   // --ease-out-expo in global.css
const coming = new WeakMap<Element, Animation>();
function enter(el: Element, { delay = 0, rise = 6, time = 220 } = {}) {
  coming.get(el)?.cancel();
  const still = calm.matches || !rise;
  const from = still ? { opacity: 0 } : { opacity: 0, transform: `translateY(${rise}px)` };
  const to = still ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0)' };
  coming.set(el, el.animate([from, to], { duration: time, delay, easing: EASE_OUT, fill: 'backwards' }));
}

// ---- moving it: the pointer, the slider, Play ----
const range = one<HTMLInputElement>('[data-input]');
const playButton = one<HTMLButtonElement>('[data-play]');
const playLabel = one<HTMLElement>('[data-play-label]');
function play(on: boolean) {
  const step = steps[at];
  if (on === playing || (on && !step)) return;
  playing = on;
  playLabel.textContent = on ? 'Pause' : 'Play';
  playButton.setAttribute('aria-pressed', String(on));
  if (on && step) {
    coast = 0;
    if (!steady && !step.input.round) {
      const { min, max } = step.input;
      phase = Math.asin(clamp((inputs[at] - (min + max) / 2) / ((max - min) / 2), -1, 1));
    }
    steady = true;
  }
  wake();
}
/** A hand on it: Play stops where it is, with no easing out, and so does any coasting. */
function hush() {
  play(false);
  rate = 0;
  coast = 0;
}
playButton.addEventListener('click', () => play(!playing));

let speed = 0, movedAt = 0;
function pointerAt(e: PointerEvent): number | null {
  const step = steps[at], to = svg.getScreenCTM();
  if (!step || !to) return null;
  const here = new DOMPoint(e.clientX, e.clientY).matrixTransform(to.inverse());
  return step.follow(here.x, -here.y, settings[at]);
}
function drag(e: PointerEvent) {
  const to = pointerAt(e);
  if (to === null) return;
  const dt = (e.timeStamp - movedAt) / 1000;
  if (dt > 0) speed += (gap(to, inputs[at]) / dt - speed) * Math.min(1, dt / 0.05);
  movedAt = e.timeStamp;
  aim(to, false);
}
svg.addEventListener('pointerdown', (e) => {
  const to = pointerAt(e);
  if (to === null) return;
  hush();
  svg.setPointerCapture(e.pointerId);
  svg.classList.add('is-held');
  speed = 0;
  movedAt = e.timeStamp;
  aim(to, true);   // a press away from the handle: the spring brings the machine to the pointer
  const stop = (end: PointerEvent) => {
    svg.classList.remove('is-held');
    svg.removeEventListener('pointermove', drag);
    svg.removeEventListener('pointerup', stop);
    svg.removeEventListener('pointercancel', stop);
    const step = steps[at];
    if (!step || calm.matches || end.type !== 'pointerup' || end.timeStamp - movedAt > 80) return;
    // Let go while still moving, and it carries on for a moment.
    const span = step.input.max - step.input.min;
    const most = (step.input.round ? 2.5 : 2) * span;
    if (Math.abs(speed) > 0.25 * span) { coast = clamp(speed, -most, most); wake(); }
  };
  svg.addEventListener('pointermove', drag);
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
});

/** A slider whose thumb is not held to steps, so it glides under Play. A press on its track
    is a jump; a drag of its thumb passes straight through; the keys move it a fiftieth of its
    length at once (Page Up and Page Down a tenth, Home and End to the ends). */
function slider(input: HTMLInputElement, set: (value: number, glide: boolean) => void) {
  let jump = false;
  input.step = 'any';
  input.addEventListener('pointerdown', () => { jump = true; });
  input.addEventListener('input', () => { set(Number(input.value), jump); jump = false; });
  input.addEventListener('keydown', (e) => {
    const min = Number(input.min), max = Number(input.max), by: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 };
    const to = e.key in by ? Number(input.value) + (by[e.key] * (max - min)) / 50 : e.key === 'Home' ? min : e.key === 'End' ? max : null;
    if (to === null) return;
    e.preventDefault();
    set(clamp(to, min, max), false);
  });
}
slider(range, (value, glide) => { hush(); aim(value, glide); });

// ---- the one thing to change ----
const settingRow = one<HTMLElement>('[data-setting]');
const settingRange = one<HTMLInputElement>('[data-setting-range]');
const settingLabel = one<HTMLElement>('[data-setting-label]');
const choiceRow = one<HTMLElement>('[data-setting-choices]');
const says = one<HTMLElement>('[data-says]');
function setSetting(value: number, glide = false, time = FOLLOW) {
  const step = steps[at];
  if (glide && !calm.matches && value !== settings[at]) {
    lagSetTime = time;
    // A slider's value lags behind. With choices, the old one's share has all its way to fall and the new one's all its way to rise.
    if (step?.setting?.choices) { lagMix[settings[at] - 1].x += 1; lagMix[value - 1].x -= 1; }
    else lagSet.x += settings[at] - value;
  }
  settings[at] = value;
  if (step?.setting && !step.setting.choices) settingRange.value = String(value);
  for (const button of all<HTMLButtonElement>('[data-choice]')) button.setAttribute('aria-pressed', String(Number(button.dataset.choice) === value));
  const sentence = step?.says?.(value) ?? '';
  says.hidden = !sentence;
  if (says.textContent !== sentence) {
    says.textContent = sentence;
    if (sentence && glide) enter(says, { rise: 0, time: 180 });
  }
  wake();
}
slider(settingRange, (value, glide) => setSetting(value, glide));
/** The sentence under the choices is not the same length for every choice. Room is kept for
    the longest, so nothing below it moves when the choice changes. */
function roomForSays() {
  const step = steps[at];
  says.style.minHeight = '';
  if (!step?.says || !step.setting?.choices) return;
  const now = says.textContent, hidden = says.hidden;
  says.hidden = false;
  let most = 0;
  step.setting.choices.forEach((_, i) => { says.textContent = step.says!(i + 1); most = Math.max(most, says.offsetHeight); });
  says.textContent = now;
  says.hidden = hidden;
  says.style.minHeight = `${most}px`;
}
let saysWidth = 0;
new ResizeObserver(([entry]) => {
  if (Math.abs(entry.contentRect.width - saysWidth) < 1) return;
  saysWidth = entry.contentRect.width;
  roomForSays();
}).observe(says.parentElement!);

// ---- the question ----
const ask = one<HTMLElement>('[data-ask]');
const answers = one<HTMLElement>('[data-answers]');
const verdict = one<HTMLElement>('[data-verdict]');
const TICK = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function say(text: string) {
  verdict.textContent = text;
  enter(verdict, { rise: 4, time: 200 });
}
function showQuestion(step: Step) {
  ask.textContent = step.question.ask;
  verdict.textContent = done[at] ? 'Right. ' + step.question.why : '';
  answers.replaceChildren(...step.question.choices.map((text, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sim-answer';
    button.textContent = text;
    if (done[at] && i === step.question.right) markRight(button);
    button.addEventListener('click', () => {
      for (const other of answers.children) other.classList.remove('is-wrong');
      if (i === step.question.right) {
        done[at] = true;
        markRight(button, true);
        say('Right. ' + step.question.why);
        showProgress();
      } else {
        button.classList.add('is-wrong');
        // A small shake of the head. It can be pressed again at once, and starts again cleanly.
        if (!calm.matches) button.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' }], { duration: 240, easing: EASE_OUT });
        say('Not that one. ' + (step.question.hint ?? 'Move it again and watch: ' + step.notice.charAt(0).toLowerCase() + step.notice.slice(1)));
      }
    });
    return button;
  }));
}
function markRight(button: HTMLButtonElement, now = false) {
  button.classList.add('is-right');
  if (button.querySelector('svg')) return;
  button.insertAdjacentHTML('afterbegin', TICK);
  if (now && !calm.matches) button.firstElementChild!.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 160, easing: EASE_OUT });
}

// ---- going from step to step ----
const tabs = all<HTMLButtonElement>('[data-step]');
const stepsRow = one<HTMLElement>('.sim-steps');
const count = one<HTMLElement>('[data-count]');
const title = one<HTMLElement>('[data-title]');
const todo = one<HTMLElement>('[data-do]');
const body = one<HTMLElement>('[data-body]');
const notice = one<HTMLElement>('[data-notice]');
const back = one<HTMLButtonElement>('[data-back]');
const next = one<HTMLButtonElement>('[data-next]');
const onward = all<HTMLElement>('[data-onward]');
const waiting = one<HTMLElement>('[data-waiting]');
const live = one<HTMLElement>('[data-live]');
const COUNT = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
function showProgress() {
  tabs.forEach((tab, i) => {
    tab.classList.toggle('is-done', done[i]);
    tab.setAttribute('aria-current', i === at ? 'step' : 'false');
    tab.setAttribute('aria-label', `Step ${i + 1}: ${tab.dataset.name}${done[i] ? ', answered' : ''}`);
  });
  const total = done.filter(Boolean).length;
  one('[data-total]').textContent = total === done.length ? `All ${COUNT[total] ?? total} answered.` : `${total} of ${done.length} answered`;
}
/** Bring the row of step numbers to just under the nav, from wherever the page is. */
const navRow = document.querySelector('.site-nav-row');
function toRow(smooth: boolean) {
  const by = stepsRow.getBoundingClientRect().top - ((navRow?.getBoundingClientRect().bottom ?? 0) + 16);
  if (Math.abs(by) > 1) scrollBy({ top: by, behavior: smooth && !calm.matches ? 'smooth' : 'auto' });
}
/** The reader asked for a step: Next, Back, a number, or an address that names one. The step
    is read from its top, so its numbers go to just under the nav and its title takes the
    focus, which is also where a screen reader starts reading. */
function arrive(smooth: boolean) {
  toRow(smooth);
  title.focus({ preventScroll: true });
}
/** Open a step. `lively` is for a step opened with the pointer, or by the page as it loads:
    its words and its machine come in with a short fade, and a machine seen for the first time
    glides into place, which shows what moves. A step opened from the keyboard is there at once.
    `asked` is false when the page opens a step by itself: as it loads, or when the finger's
    data comes in. */
function show(to: number, lively = false, asked = true) {
  hush();
  lagIn.x = lagIn.v = lagSet.x = lagSet.v = 0;
  steady = false;
  at = to;
  const step = steps[at];
  lagMix = (step?.setting?.choices ?? []).map(() => ({ x: 0, v: 0 }));
  count.textContent = `Step ${at + 1} of ${steps.length}`;
  back.disabled = at === 0;
  // The last step has no next one. In its place is the way on: Lesson 1, or For teachers.
  const last = at === steps.length - 1;
  next.hidden = last;
  for (const link of onward) link.hidden = !last;
  fingerBox.hidden = at !== FINGER;
  live.hidden = !step;
  waiting.hidden = !!step;
  showProgress();
  todo.hidden = !step;
  if (!step) {
    title.textContent = tabs[at].dataset.name ?? '';
    if (asked) arrive(lively);
    return;
  }
  title.textContent = step.title;
  todo.textContent = step.todo;
  body.replaceChildren(...step.body.map((text) => Object.assign(document.createElement('p'), { textContent: text })));
  notice.textContent = step.notice;
  one('[data-input-label]').textContent = step.input.label;
  range.min = String(step.input.min);
  range.max = String(step.input.max);
  range.value = String(inputs[at]);
  svg.setAttribute('aria-label', `${step.title}. ${step.notice}`);
  settingRow.hidden = !step.setting;
  if (step.setting) {
    const s = step.setting;
    settingLabel.textContent = s.label;
    settingRange.hidden = !!s.choices;
    choiceRow.hidden = !s.choices;
    if (s.choices) {
      choiceRow.replaceChildren(...s.choices.map((text, i) => {
        const button = Object.assign(document.createElement('button'), { type: 'button', textContent: text, className: 'sim-choice' });
        button.dataset.choice = String(i + 1);
        // One choice turns into the other on the stage. From the keyboard it is there at once.
        button.addEventListener('click', (e) => setSetting(i + 1, e.detail > 0, MORPH));
        return button;
      }));
    } else {
      settingRange.min = String(s.min);
      settingRange.max = String(s.max);
    }
  }
  showQuestion(step);
  setSetting(settings[at]);
  roomForSays();
  if (lively && !seen[at] && !calm.matches) {
    lagIn.x = -(step.input.round ? 45 : 0.2 * (step.input.max - step.input.min));
    lagInTime = MORPH;
  }
  seen[at] = true;
  paint();
  wake();
  if (lively) {
    enter(svg, { rise: 0 });
    enter(title);
    enter(live, { delay: 40 });
  }
  // Pressing "Next step" at the foot of one step should not leave the reader at the foot of the next.
  if (asked) arrive(lively);
}
tabs.forEach((tab, i) => tab.addEventListener('click', (e) => show(i, e.detail > 0)));
back.addEventListener('click', (e) => show(at - 1, e.detail > 0));
next.addEventListener('click', (e) => show(at + 1, e.detail > 0));

// A link can name its step: .../simulator/#step-3 opens "A four-bar". Lesson 1's "Change it" does.
const named = Number(/^#step-(\d+)$/.exec(location.hash)?.[1] ?? 0), linked = named >= 1 && named <= steps.length;
show(linked ? named - 1 : 0, true, false);
if (linked) {
  // An address that names a step opens on the step, not on the page's header. Nothing has been
  // seen yet, so the page does not glide there. If the font arrives after that and moves the
  // row, it is put back, unless the reader has scrolled meanwhile.
  arrive(false);
  const placed = scrollY;
  document.fonts.ready.then(() => { if (Math.abs(scrollY - placed) < 2) toRow(false); });
}
root.dataset.ready = 'steps';

// The last step needs the hand's own data: its tables for the drawing, its parts for the picture.
loadHand(root.dataset.handData!).then(({ info, data }) => {
  const [low, high] = extent(info, data, 'finger2:T');
  steps[FINGER] = fingerStep(info.fingers, [high[0] - 2, (low[2] + high[2]) / 2]);
  const view = startHandView(fingerCanvas, info, data, { only: (part) => part.startsWith('finger2:'), look: [146, info.fingers.y[2], 56], reach: [152, 76], face: SIDE_ON });   // the finger of Final v3 reaches X 0..291, Z -15..127 mm through its travel
  finger = view;
  if (!view) one('[data-three-note]').textContent = 'This browser could not draw the 3D finger. The drawing above is the same finger.';
  else one<HTMLElement>('[data-three-note]').hidden = true;
  root.dataset.ready = 'all';
  if (at === FINGER) show(FINGER, true, false);
}).catch((error: Error) => {
  waiting.textContent = 'The finger could not be loaded, so this step is missing. ' + (error.message.startsWith('The CAD') ? error.message + '.' : '');
  root.dataset.ready = 'failed';
});

// For the page's own checks. Not used by the page.
(window as unknown as { helpingHandSim: unknown }).helpingHandSim = { inputs, settings, done, at: () => at, steps, show, shown: () => (steps[at] ? shown(steps[at]!) : null), moving: () => !!frame, paint };
