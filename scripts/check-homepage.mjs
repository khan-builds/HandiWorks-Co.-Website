// The hand-edited homepage has no build step of its own, so this is its only safety net before
// deploy. It fails if any inline <script> in index.html does not parse, or if the scroll
// story's numbers no longer agree with one another.
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (!scripts.length) throw new Error('index.html has no inline script: the hand animation is missing.');
for (const [, source] of scripts) new Function(source);
console.log(`index.html: ${scripts.length} inline scripts parse.`);

// The story is 13,000 steps. The captions, the small finger under the words, the hand coming
// apart and the row's leaving are each keyed to those steps by a number of their own, in the
// hand script. A change to one that forgets the others shows as a caption over the wrong
// picture or a finger that bends before it is whole, and no error. These are the ties.
const story = {};
const read = (name, pattern = '[\\d.]+') => {
  const found = html.match(new RegExp(`\\b${name}=(${pattern})`));
  if (!found) throw new Error(`index.html: the hand script no longer sets ${name}. scripts/check-homepage.mjs reads it by that name.`);
  return (story[name] = new Function(...Object.keys(story), `return ${found[1]}`)(...Object.values(story)));
};
const list = '\\[[^\\]]*\\]';
const LENGTH = read('LENGTH'), START = read('START'), SCENES = read('SCENES', list), FADE = read('FADE');
const BURST_AT = read('BURST_AT'), CURLS = read('CURLS', list), BAR_LEAVES = read('BAR_LEAVES', list), INKS = read('INKS', list);
const scrolled = (share) => START + (LENGTH - START) * share;   // the step a share of the scroll shows
const must = (holds, message) => { if (!holds) throw new Error(`index.html, the scroll story: ${message}`); };
const count = (pattern) => (html.match(pattern) ?? []).length;

must(count(/<article class="story-scene">/g) === SCENES.length && count(/<g class="step[ "]/g) === SCENES.length,
  `SCENES has ${SCENES.length} captions, so the page needs as many .story-scene articles and as many parts in the small finger (scripts/finger_outline.py draws those).`);
must(SCENES[0] === 0 && SCENES.every((at, i) => !i || at >= SCENES[i - 1] + 2 * FADE),
  `each caption needs 2 x FADE (${2 * FADE}) steps to come and go before the next one starts. SCENES is ${SCENES}.`);
must(START > 0 && START + FADE <= SCENES[1],
  `the opening the page plays by itself (steps 0 to START, ${START}) has to be over before the first caption starts to leave (${SCENES[1] - FADE}).`);
must(CURLS[0] >= SCENES.at(-1) + FADE,
  `the small finger starts to curl at step ${CURLS[0]}, before its last part is fully there (${SCENES.at(-1) + FADE}).`);
must(CURLS[1] <= scrolled(BAR_LEAVES[0]),
  `the small finger is still curling at step ${CURLS[1]} when its row starts to fade (step ${Math.round(scrolled(BAR_LEAVES[0]))}).`);
must(BURST_AT > SCENES.at(-1) && BURST_AT < LENGTH, `the hand has to come apart (BURST_AT, ${BURST_AT}) after the last caption starts and before the story ends.`);
must(BAR_LEAVES[0] < BAR_LEAVES[1] && BAR_LEAVES[1] < 1 && INKS[0] < INKS[1] && INKS[1] < 1,
  'BAR_LEAVES and INKS are shares of the scroll: each pair has to rise and end below 1, so both are done before the stage leaves.');
console.log(`index.html: the story's ${SCENES.length} captions, the opening, the small finger and the ending agree.`);
