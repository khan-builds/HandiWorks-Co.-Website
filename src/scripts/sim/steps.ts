/** The simulator's first six steps: from one see-saw to a double reverse four-bar.

    Each step is a small machine of bars and pins, worked out with nothing but circles: a pin
    that sits on two bars is where two circles meet. `draw` says where every bar is for one
    position of the part the student moves. Lengths are in the drawing's own units, x to the
    right and y up. The last step, the hand's own finger, is in finger.ts.

    The stage is a navy panel, and the bars take the site's own colours on navy: see the
    colours below. A kind of bar looks the same in every step, so by the last step the student
    has already met each one doing the same job. */

export type Point = [number, number];
/** `faint` is the frame, drawn dotted. `closed` is a plate, drawn filled. `hollow` is a rod,
    drawn as an outline. `load` is what a lift carries, drawn in the site's lime. */
export type Bar = { points: Point[]; colour: string; name?: string; faint?: boolean; closed?: boolean; hollow?: boolean; load?: boolean };
export type Drawing = {
  bars: Bar[];
  /** Pins that hold a bar to the frame, and pins that join two bars. */
  fixed: Point[];
  joints: Point[];
  /** The point the student drags. */
  handle: Point;
  labels?: { at: Point; text: string; anchor?: 'start' | 'middle' | 'end' }[];
  /** Thin lines that show a path or a level, as SVG path data in drawing units (y up). */
  traces?: Point[][];
};
export type Step = {
  title: string;
  /** Where the title is an engineer's term, the same thing in plain words. The Lessons page
      lists the step to a teacher as the plain name with the term after it in brackets. */
  plain?: string;
  body: string[];
  /** One instruction that stands alone: what to drag. On a narrow screen, where the drawing
      comes before the words, it sits above the drawing with the title. */
  todo: string;
  notice: string;
  /** What the student moves. `round` means it goes all the way round, so Play keeps turning it.
      `text` is the slider's value in words, for a screen reader. */
  input: { label: string; min: number; max: number; start: number; round?: boolean; text?(value: number): string };
  /** One thing about the machine the student can change. `choices` makes it a set of buttons,
      and the setting is then 1 for the first choice, 2 for the second, and so on. */
  setting?: { label: string; min: number; max: number; start: number; step: number; choices?: string[]; text?(value: number): string };
  /** A sentence about the choice that is showing, under the buttons. */
  says?(setting: number): string;
  /** The part of the drawing to show: left, bottom, width, height. */
  window: [number, number, number, number];
  /** `shares` is given to a step with choices: how much of each choice is showing, in the
      order of the buttons. One of them is 1 and the rest 0, except while the page turns one
      choice into another, when the old one's share falls as the new one's rises. */
  draw(input: number, setting: number, shares?: number[]): Drawing;
  /** Where a pointer at (x, y) puts the input. */
  follow(x: number, y: number, setting: number): number;
  /** `hint` is what a wrong answer is told. Without one it is told to watch for `notice`. */
  question: { ask: string; choices: string[]; right: number; why: string; hint?: string };
};

/** The unit of every length on the stage. The finger of the last step comes from the CAD in
    millimetres. The machines of steps 1 to 6 are made up, with no size of their own, and are
    given the same unit so that a readout says what its number counts. */
export const UNIT = 'mm';
/** A turn in words, for a slider a screen reader reads: "Tipped 14°, left end down". */
const tipped = (verb: string, tip: number) => (Math.round(tip) ? `${verb} ${Math.abs(Math.round(tip))}°, left end ${tip > 0 ? 'down' : 'up'}` : 'Level');

// The stage's colours (2026-11-29). The stage is the theme's navy, and what is drawn on it is
// what the theme puts on navy: its sky, white, and lime for the one thing to watch. No colour
// here is the hand's own: until that day the bars wore the hand's blues and golds.
//   - Bars that swing on a pin run from sky to white along the chain: the first, the middle one
//     (sky half way to white), the last.
//   - A rod, which carries the motion from one bar to the next, is an outline in sky (`rod`).
//   - The frame, and a tower or a base that stands for it, is a soft blue-white.
//   - Lime is what the student moves or watches: the carriage under the handle, a lift's load.
//   - PALE is a part of the finger that is not lit: navy, a little raised.
// The page's styles (simulator.astro) hold the same sky, white and lime for the pins, the
// handle and the labels, from the theme's tokens.
export const SEGMENT_1 = '#70d0f0', SEGMENT_2 = '#b5e6f7', SEGMENT_3 = '#ffffff', ROD_INK = '#70d0f0', FRAME = '#9fb2dc', CARRIAGE = '#e5fec3', PALE = '#3f5a99';
/** A rod: a bar that carries the motion from one bar to the next. It is drawn as an outline. */
export const rod = (points: Point[], colour: string = ROD_INK): Bar => ({ points, colour, hollow: true });

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));
const from = (p: Point, length: number, angle: number): Point => [p[0] + length * Math.cos(angle), p[1] + length * Math.sin(angle)];
const far = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const angleOf = (centre: Point, x: number, y: number) => Math.atan2(y - centre[1], x - centre[0]);
/** The angle brought into -180 to 180 degrees. */
const wrap = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;

/** Where a circle about `a` and a circle about `b` meet: the meeting point to the left of the
    line from a to b when `left` is true, the other one when it is false. If they cannot reach
    each other, the nearest thing: the point on the line between them. */
export function meet(a: Point, ra: number, b: Point, rb: number, left: boolean): Point {
  const d = far(a, b) || 1e-9;
  const along = (d * d + ra * ra - rb * rb) / (2 * d);
  const up = Math.sqrt(Math.max(0, ra * ra - along * along)) * (left ? 1 : -1);
  const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
  return [a[0] + ux * along - uy * up, a[1] + uy * along + ux * up];
}
const arc = (centre: Point, radius: number, fromAngle: number, toAngle: number): Point[] =>
  Array.from({ length: 25 }, (_, i) => from(centre, radius, fromAngle + ((toAngle - fromAngle) * i) / 24));

// ---- 1. a see-saw ----
const seesaw: Step = {
  title: 'A see-saw',
  body: ['A bar that turns on a pin is a lever. A see-saw is one. Push one end down and the other end comes up.', 'Drag the left end. Then move the pin and try again.'],
  todo: 'Drag the left end of the bar.',
  notice: 'The end that is further from the pin always travels further.',
  input: { label: 'Tip the bar', min: -24, max: 24, start: 14, text: (tip) => tipped('Tipped', tip) },
  setting: { label: 'Where the pin is', min: 20, max: 80, start: 32, step: 1, text: (pin) => `${Math.round(pin)}% of the way along the bar from its left end` },
  window: [-260, -170, 520, 340],
  draw(tip, pin) {
    const pivot: Point = [-200 + 4 * pin, 0], a = rad(tip);
    const left = from(pivot, 4 * pin, a + Math.PI), right = from(pivot, 400 - 4 * pin, a);
    const swing = rad(24);
    return {
      bars: [{ points: [left, right], colour: SEGMENT_1 }],
      fixed: [pivot],
      joints: [],
      handle: left,
      traces: [arc(pivot, 4 * pin, Math.PI - swing, Math.PI + swing), arc(pivot, 400 - 4 * pin, -swing, swing)],
      labels: [
        { at: [left[0], left[1] + (tip > 0 ? -34 : 30)], text: `${Math.round(Math.abs(left[1]))} ${UNIT} ${tip > 0 ? 'down' : 'up'}`, anchor: 'middle' },
        { at: [right[0], right[1] + (tip > 0 ? 30 : -34)], text: `${Math.round(Math.abs(right[1]))} ${UNIT} ${tip > 0 ? 'up' : 'down'}`, anchor: 'middle' },
      ],
    };
  },
  follow(x, y, pin) {
    const pivot: Point = [-200 + 4 * pin, 0];
    return clamp(wrap((angleOf(pivot, x, y) * 180) / Math.PI - 180), -24, 24);
  },
  question: {
    ask: 'The pin is close to the left end. You push the left end down a little. Which end moves further?',
    choices: ['The left end', 'The right end', 'Both move the same'],
    right: 1,
    why: 'The right end is further from the pin, so it sweeps a bigger arc.',
  },
};

// ---- 2. two see-saws joined by a rod ----
// The first see-saw's right end and the second one's left end are joined by a rod. Moving the
// second see-saw's pin changes how long its arm on the rod's side is.
const FIRST_PIN: Point = [-170, -70], FIRST_OUT = 110, FIRST_IN = 90, ROD = 130, SECOND_BAR = 250;
function linked(tip: number, arm: number) {
  const a = rad(tip);
  const grip = from(FIRST_PIN, FIRST_IN, a + Math.PI), out = from(FIRST_PIN, FIRST_OUT, a);
  // At rest the rod stands straight up from the first see-saw's end, and the second see-saw is level.
  const pin: Point = [FIRST_PIN[0] + FIRST_OUT + arm, FIRST_PIN[1] + ROD];
  const end = meet(out, ROD, pin, arm, true);
  const turn = angleOf(pin, end[0], end[1]) + Math.PI;
  const other = from(pin, SECOND_BAR - arm, turn);
  return { grip, out, pin, end, other, turned: wrap((turn * 180) / Math.PI) };
}
const twoSeesaws: Step = {
  title: 'Two see-saws and a rod',
  body: ['Join the end of one see-saw to the end of another with a rod. Now moving the first one moves the second. The rod carries the motion across.', 'Drag the left end of the lower see-saw. Then move the upper see-saw\'s pin.'],
  todo: 'Drag the left end of the lower see-saw.',
  notice: 'The closer the upper pin is to the rod, the further the upper see-saw swings.',
  input: { label: 'Tip the lower see-saw', min: -20, max: 20, start: 12, text: (tip) => tipped('Turned', tip) },
  setting: { label: 'Where the upper pin is', min: 60, max: 190, start: 125, step: 1, text: (arm) => `${Math.round(arm)} ${UNIT} from the rod` },
  window: [-290, -190, 580, 380],
  draw(tip, arm) {
    const m = linked(tip, arm);
    return {
      bars: [{ points: [m.grip, m.out], colour: SEGMENT_1 }, rod([m.out, m.end]), { points: [m.end, m.other], colour: SEGMENT_2 }],
      fixed: [FIRST_PIN, m.pin],
      joints: [m.out, m.end],
      handle: m.grip,
      labels: [{ at: [m.other[0], m.other[1] + 30], text: `turned ${Math.round(Math.abs(m.turned))}°`, anchor: 'end' }, { at: [m.grip[0] + 4, m.grip[1] - 30], text: `turned ${Math.abs(Math.round(tip))}°`, anchor: 'start' }],
    };
  },
  follow(x, y) {
    return clamp(wrap((angleOf(FIRST_PIN, x, y) * 180) / Math.PI - 180), -20, 20);
  },
  question: {
    ask: 'You slide the upper pin closer to the rod. For the same push on the lower see-saw, the upper one turns…',
    choices: ['More', 'Less', 'The same'],
    right: 0,
    why: 'The rod moves its end of the upper see-saw the same distance. On a shorter arm, the same distance is a bigger turn.',
  },
};

// ---- 3. a four-bar ----
const LEFT_PIN: Point = [-120, -60], RIGHT_PIN: Point = [100, -60], COUPLER = 215, ROCKER = 150;
function fourBar(turn: number, crank: number) {
  const a = from(LEFT_PIN, crank, rad(turn));
  const b = meet(a, COUPLER, RIGHT_PIN, ROCKER, true);
  return { a, b, rock: (angleOf(RIGHT_PIN, b[0], b[1]) * 180) / Math.PI };
}
const fourBarStep: Step = {
  title: 'A four-bar',
  plain: 'Four bars in a loop',
  body: ['Count the bars: the two see-saws, the rod, and the frame that holds the two pins. Four bars joined in a loop is a four-bar linkage.', 'Make the first bar short enough and it can go all the way round. Then it is called a crank. Drag it round, or press Play.'],
  todo: 'Drag the crank round, or press Play.',
  notice: 'The crank goes round and round. The far bar only rocks out and back. That is how a motor that spins can move a part that swings.',
  input: { label: 'Turn the crank', min: 0, max: 360, start: 50, round: true, text: (turn) => `${Math.round(turn) % 360}°` },
  setting: { label: 'Length of the crank', min: 35, max: 90, start: 60, step: 1, text: (crank) => `${Math.round(crank)} ${UNIT}` },
  window: [-270, -190, 540, 380],
  draw(turn, crank) {
    const m = fourBar(turn, crank);
    const rocks = Array.from({ length: 73 }, (_, i) => fourBar(i * 5, crank).rock);
    const low = Math.min(...rocks), high = Math.max(...rocks);
    return {
      bars: [{ points: [LEFT_PIN, RIGHT_PIN], colour: FRAME, faint: true }, { points: [LEFT_PIN, m.a], colour: SEGMENT_1 }, rod([m.a, m.b]), { points: [RIGHT_PIN, m.b], colour: SEGMENT_2 }],
      fixed: [LEFT_PIN, RIGHT_PIN],
      joints: [m.a, m.b],
      handle: m.a,
      traces: [arc(LEFT_PIN, crank, 0, 2 * Math.PI), arc(RIGHT_PIN, ROCKER, rad(low), rad(high))],
      labels: [
        { at: [LEFT_PIN[0], LEFT_PIN[1] - 36], text: 'crank', anchor: 'middle' },
        { at: [(m.a[0] + m.b[0]) / 2, (m.a[1] + m.b[1]) / 2 + 24], text: 'rod', anchor: 'middle' },
        { at: [RIGHT_PIN[0] + 18, RIGHT_PIN[1] - 36], text: `rocker: swings ${Math.round(high - low)}°`, anchor: 'middle' },
        { at: [(LEFT_PIN[0] + RIGHT_PIN[0]) / 2, LEFT_PIN[1] - 14], text: 'frame', anchor: 'middle' },
      ],
    };
  },
  follow(x, y) {
    return (((angleOf(LEFT_PIN, x, y) * 180) / Math.PI) % 360 + 360) % 360;
  },
  question: {
    ask: 'The crank turns one full circle. What does the far bar do?',
    choices: ['It goes round once too', 'It rocks out and back once', 'It stays still'],
    right: 1,
    why: 'The far bar is too long to be pulled all the way round, so the rod swings it out and back.',
  },
};

// ---- 4. a six-bar ----
// The four-bar again, further left. Its rocker is one bar with a third pin on it, and from that
// pin a second rod drives a last bar on a third frame pin: a second four-bar that shares a bar
// with the first.
const P1: Point = [-230, -80], P2: Point = [-60, -80], P3: Point = [150, -80];
const ROD_1 = 170, ROCK_1 = 115, REACH = 185, ROD_2 = 290, LAST = 100;
function sixBar(turn: number, crank: number) {
  const a = from(P1, crank, rad(turn));
  const b = meet(a, ROD_1, P2, ROCK_1, true);
  const lean = angleOf(P2, b[0], b[1]);
  const c = from(P2, REACH, lean);
  const d = meet(c, ROD_2, P3, LAST, true);
  return { a, b, c, d, rock: (lean * 180) / Math.PI, last: (angleOf(P3, d[0], d[1]) * 180) / Math.PI };
}
const sixBarStep: Step = {
  title: 'A six-bar',
  plain: 'Two loops that share a bar',
  body: ['Give the rocking bar one more pin, and hang a second rod and a last bar from it. That is a second four-bar, and it shares a bar with the first. Six bars in all, counting the frame.', 'Turn the crank and watch the motion pass from one loop to the next.'],
  todo: 'Drag the crank round, or press Play.',
  notice: 'The last bar swings further than the bar that drives it. One motor, two loops, and a movement neither loop could make alone.',
  input: { label: 'Turn the crank', min: 0, max: 360, start: 40, round: true, text: (turn) => `${Math.round(turn) % 360}°` },
  setting: { label: 'Length of the crank', min: 30, max: 60, start: 48, step: 1, text: (crank) => `${Math.round(crank)} ${UNIT}` },
  window: [-300, -190, 600, 380],
  draw(turn, crank) {
    const m = sixBar(turn, crank);
    const sweep = Array.from({ length: 73 }, (_, i) => sixBar(i * 5, crank));
    const span = (key: 'rock' | 'last') => Math.round(Math.max(...sweep.map((s) => s[key])) - Math.min(...sweep.map((s) => s[key])));
    return {
      bars: [
        { points: [P1, P3], colour: FRAME, faint: true },
        { points: [P1, m.a], colour: SEGMENT_1 }, rod([m.a, m.b]), { points: [P2, m.c], colour: SEGMENT_2 },
        rod([m.c, m.d]), { points: [P3, m.d], colour: SEGMENT_3 },
      ],
      fixed: [P1, P2, P3],
      joints: [m.a, m.b, m.c, m.d],
      handle: m.a,
      traces: [arc(P1, crank, 0, 2 * Math.PI)],
      labels: [
        { at: [P2[0], P2[1] - 36], text: `swings ${span('rock')}°`, anchor: 'middle' },
        { at: [P3[0], P3[1] - 36], text: `swings ${span('last')}°`, anchor: 'middle' },
      ],
    };
  },
  follow(x, y) {
    return (((angleOf(P1, x, y) * 180) / Math.PI) % 360 + 360) % 360;
  },
  question: {
    ask: 'How many of the six bars move when the crank turns?',
    choices: ['Three', 'Five', 'Six'],
    right: 1,
    why: 'The crank, two rods and two rocking bars move. The sixth bar is the frame, and it stays still.',
    hint: 'Turn the crank and count the bars as they move. The dotted line is the frame, and it counts as a bar.',
  },
};

// ---- 5. a parallelogram lift: the four-bar, then the six-bar ----
// The two linkages of steps 3 and 4 with one rule added: opposite bars are the same length, so
// every loop is a parallelogram and stays one. That is where their use shows: the frame is an
// upright tower, so the bar at the far end stays upright, and what it carries stays level.
//
// The four-bar: the tower's two pins, two arms the same length, and the end bar.
// The six-bar: the upper arm is twice as long, the first end bar becomes an upright with a
// third pin, and a top arm from that pin holds a second end bar at the long arm's end. Two
// parallelograms that share the long arm and the upright, and twice the reach.
const TOWER: Point = [-240, -126], RUNG = 46, SPAN = 165, DIPPED = -18, LIFTED = 32;   // RUNG: between the two pins of every upright. The arms' angle at the bottom and at the top, in degrees
/** `six` is how far the six-bar has grown out of the four-bar, 0 to 1. Part way, the upper arm
    is part way to twice its length, and the end bar rides out on it with the platform. */
function carry(turn: number, six: number) {
  const a = rad(turn);
  const low = TOWER, high: Point = [TOWER[0], TOWER[1] + RUNG];
  const near1 = from(low, SPAN, a), near2 = from(high, SPAN, a), near3: Point = [near2[0], near2[1] + six * RUNG];
  const armEnd = from(high, (1 + six) * SPAN, a);
  const foot: Point = [near1[0] + (armEnd[0] - near2[0]), near1[1] + (armEnd[1] - near2[1]) + six * RUNG], top: Point = [foot[0], foot[1] + RUNG];
  // The pin the platform sits on goes round this point, at this distance.
  const centre: Point = [high[0], high[1] + six * RUNG], reach = (1 + six) * SPAN;
  return { low, high, near1, near2, near3, armEnd, foot, top, centre, reach };
}
const liftStep: Step = {
  title: 'A parallelogram lift',
  body: ['Take the four-bar and the six-bar again, and make their opposite bars the same length. Every loop is now a parallelogram, and a parallelogram\'s opposite bars stay parallel however it moves.', 'The frame is an upright tower, so the bar at the far end stays upright too. That is a robot\'s lift arm: it carries a load up without tipping it. Drag the platform up, then switch to the six-bar.'],
  todo: 'Drag the platform up.',
  notice: 'The arms turn, but the platform never tilts. The six-bar carries it twice as far for the same turn.',
  input: { label: 'Lift the platform', min: DIPPED, max: LIFTED, start: 4, text: (turn) => `Arms turned ${Math.round(turn - DIPPED)}°` },
  setting: { label: 'Linkage', min: 1, max: 2, start: 1, step: 1, choices: ['Four-bar', 'Six-bar'] },
  says: (which) => which >= 2
    ? 'Six bars: the tower, a short arm, an arm twice as long, an upright between them, a top arm and the end bar. Two parallelograms that share two bars, as the two loops of step 4 share one.'
    : 'Four bars: the tower, two arms the same length, and the end bar. One parallelogram.',
  window: [-300, -200, 600, 400],
  draw(turn, which, shares) {
    // How far the six-bar has grown out of the four-bar: all the way, not at all, or part way while one turns into the other.
    const six = clamp(shares ? shares[1] : which - 1, 0, 1), m = carry(turn, six);
    const rise = Math.round(m.reach * (Math.sin(rad(turn)) - Math.sin(rad(DIPPED))));
    // The end bar and the platform on it are one piece. The load is a box that sits on the platform.
    const platform: Point[] = [m.foot, m.top, [m.top[0] + 80, m.top[1]]];
    const load: Point[] = [[m.top[0] + 30, m.top[1] + 10], [m.top[0] + 68, m.top[1] + 10], [m.top[0] + 68, m.top[1] + 44], [m.top[0] + 30, m.top[1] + 44]];
    return {
      bars: [
        { points: [[TOWER[0], TOWER[1] - 28], [TOWER[0], TOWER[1] + RUNG + 16]], colour: FRAME },
        { points: [m.low, m.near1], colour: SEGMENT_1 },
        { points: [m.high, m.armEnd], colour: SEGMENT_1 },
        ...(six > 0 ? [{ points: [m.near1, m.near3], colour: SEGMENT_2 }, rod([m.near3, m.top])] : []),
        { points: platform, colour: SEGMENT_3 },
        { points: load, colour: CARRIAGE, load: true },
      ],
      fixed: [m.low, m.high],
      joints: six > 0 ? [m.near1, m.near2, m.near3, m.armEnd, m.top] : [m.near1, m.near2],
      handle: m.top,
      traces: [arc(m.centre, m.reach, rad(DIPPED), rad(LIFTED))],
      labels: [
        { at: [m.top[0] + 96, m.top[1] + 10], text: `${rise} ${UNIT} up`, anchor: 'start' },
        { at: [m.top[0] + 96, m.top[1] - 16], text: 'tilt 0°', anchor: 'start' },
        // In the stage's top left corner, where no bar ever comes, on a phone's small stage too.
        { at: [-284, 172], text: `arms turned ${Math.round(turn - DIPPED)}°`, anchor: 'start' },
      ],
    };
  },
  follow(x, y, which) {
    const m = carry(0, clamp(which - 1, 0, 1));
    return clamp(wrap((angleOf(m.centre, x, y) * 180) / Math.PI), DIPPED, LIFTED);
  },
  question: {
    ask: 'For the same turn of the arms, how far does the six-bar lift the platform, next to the four-bar?',
    choices: ['Half as far', 'The same', 'Twice as far'],
    right: 2,
    why: 'Its long arm is twice the length, so the end of it rises twice as far. The second parallelogram keeps the platform level out there.',
  },
};

// ---- 6. a double reverse four-bar ----
// Two four-bars, each with its opposite bars the same length, so each stays a parallelogram.
// The upper one folds the opposite way to the lower one, so the top comes back over the base.
const BASE: Point = [-45, -150], GAP = 44, ARM = 140, FOLDED = 8, RAISED = 58;   // the arms' angle at the bottom and at the top, in degrees
function lift(height: number) {
  const a = rad(FOLDED + (RAISED - FOLDED) * clamp(height, 0, 1));
  const low1 = BASE, low2: Point = [BASE[0], BASE[1] + GAP];
  const mid1 = from(low1, ARM, a), mid2 = from(low2, ARM, a), mid3: Point = [mid2[0], mid2[1] + GAP];
  const top1 = from(mid2, ARM, Math.PI - a), top2 = from(mid3, ARM, Math.PI - a);
  return { low1, low2, mid1, mid2, mid3, top1, top2 };
}
const dr4b: Step = {
  title: 'A double reverse four-bar',
  plain: 'A lift that goes straight up',
  body: ['The lift in the last step keeps its platform level, but swings it out along an arc as it rises.', 'Stack a second parallelogram on top that folds the opposite way, and the two swings cancel. Robot lifts use this. It is called a double reverse four-bar, or DR4B. Drag the platform up.'],
  todo: 'Drag the platform up.',
  notice: 'The platform goes straight up. It never tilts, and it stays above the base.',
  input: { label: 'Lift the platform', min: 0, max: 100, start: 35, text: (height) => `${Math.round(height)}% of the way up` },
  window: [-300, -200, 600, 400],
  draw(height) {
    const m = lift(height / 100);
    const shelf: Point[] = [[m.top2[0] - 70, m.top2[1]], [m.top2[0] + 70, m.top2[1]]];
    const low = lift(0), high = lift(1);
    return {
      bars: [
        { points: [[BASE[0], BASE[1] - 22], m.low2], colour: FRAME },
        { points: [m.low1, m.mid1], colour: SEGMENT_1 }, { points: [m.low2, m.mid2], colour: SEGMENT_1 },
        { points: [m.mid1, m.mid3], colour: SEGMENT_2 },
        rod([m.mid2, m.top1]), rod([m.mid3, m.top2]),
        { points: [m.top1, m.top2], colour: SEGMENT_3 }, { points: shelf, colour: SEGMENT_3 },
      ],
      fixed: [m.low1, m.low2],
      joints: [m.mid1, m.mid2, m.mid3, m.top1, m.top2],
      handle: [m.top2[0], m.top2[1]],
      traces: [[[low.top2[0], low.top2[1]], [high.top2[0], high.top2[1]]]],
      labels: [{ at: [m.top2[0] + 84, m.top2[1] - 6], text: `${Math.round(m.top2[1] - low.top2[1])} ${UNIT} up`, anchor: 'start' }],
    };
  },
  follow(_x, y) {
    // The platform's height above its lowest place is two arms' rise.
    const lowest = lift(0).top2[1], sine = (y - lowest) / (2 * ARM) + Math.sin(rad(FOLDED));
    return clamp(((Math.asin(clamp(sine, -1, 1)) * 180) / Math.PI - FOLDED) / (RAISED - FOLDED), 0, 1) * 100;
  },
  question: {
    ask: 'Why does the platform stay level all the way up?',
    // The three are about one length, so the right one cannot be picked out by its size.
    choices: ['Each loop is a parallelogram, so its end bar stays upright', 'The bars are too stiff to bend, so the platform cannot tilt', 'The motor holds the platform level all the way to the top'],
    right: 0,
    why: 'Opposite bars of a parallelogram stay parallel. The base is upright, so the middle bar stays upright, and so does the top one.',
  },
};

export const STEPS: Step[] = [seesaw, twoSeesaws, fourBarStep, sixBarStep, liftStep, dr4b];
