# HelpingHand site: design reference and to do

What a person working on this site needs beyond the root `README.md`: what is still open, how
the homepage's hand is made from the CAD, how the Simulator is put together, and the theme.

Until 2026-11-30 this file also held the build plan, its prompts and a dated log of every
design change. They were taken out to keep it readable. The last version with them is at
commit `7756a95`: `git show 7756a95:docs/README.md`.

| Section | What it holds |
|---|---|
| [To do](#to-do) | Every open item, with who owes it. |
| [The hand on the homepage](#the-hand-on-the-homepage) | Where its shape and its motion come from, and how to rebuild it when the CAD changes. |
| [Simulator](#simulator) | The seven guided steps: their files, and how to add a step. |
| [Theme](#theme) | Colours, type, building blocks, motion, and the wording from the team poster. |

## To do

As of 2026-11-30. Tick an item by changing `[ ]` to `[x]`. Add what you find missing. Until
an item arrives, the site shows a labelled placeholder in its place.

### Who owes what

- [ ] **Golam:** the HandiWorks Co. logo as an SVG or a large PNG. Until then the site shows
  a mark traced by hand from the poster image (`src/components/Logo.astro`, with copies in
  `index.html` and `public/favicon.svg`). Goes on the nav, the footer and the browser tab.
- [ ] **Clarence:** the circuit diagram as an image file, and a look at the redrawing. The Kit
  shows the final poster's circuit, redrawn by hand from the poster picture
  (`src/components/CircuitDiagram.astro`). His file would replace it or correct it.
- [ ] **Billy:** a review of Lesson 1, and of the "Change it" step at the end of its CAD
  part: whether the part still fits one session of 55 minutes.
- [ ] **Billy:** Lesson 1 on a real finger. Its hardware and software parts teach one DC
  motor on the motor shield (terminal M1, a button on pin 2, the battery on the shield's
  power terminal, a run time of 1.5 s). The program (`public/downloads/lesson-1-finger.ino`)
  was written from the shield library's documentation and still has to be compiled and tried.
- [ ] **Billy:** wiring and assembly photos or diagrams. Goes on Lesson 1, which has no
  wiring picture.
- [ ] **Everyone:** a bio of two or three sentences and a photo. Goes on Team, which shows
  initials until a photo is in `src/lib/team.ts`.
- [ ] **The team:** a photo or a short video of the prototype moving. Every picture on the
  site is a drawing from the CAD. Goes on Home, The Kit and For teachers.
- [ ] **The team:** what is on offer. A kit for sale, the files and a parts list for free, or
  a pilot with a few classrooms; and whether the printed parts come printed. Until it is
  decided, "Request a kit" is followed by "Kits are not for sale yet".
- [ ] **The team:** one address to write to. "Request a kit" opens an email to all four
  personal addresses.
- [ ] **The team:** the grade band and the standards the lessons meet (for example NGSS
  engineering design). Goes on For teachers.
- [ ] **The team:** the tools a class needs. For teachers and The Kit say "small hex keys":
  which sizes, and whether anything is soldered.
- [ ] **The team:** what the kit would sell for, or a sentence saying no price is set. The
  site gives the cost of the parts, beside other makers' selling prices.
- [ ] **The team:** the motors and drivers. The cost table lists six DC motors at $1.16 and
  two Adafruit motor shields; the CAD's electronics plate is laid out for three L298N driver
  boards and a 9 V block, with a VEX 393 in the thumb. The Kit follows the cost table.
- [ ] **The team:** how long one finger and one hand take to print, and how much plastic.
  Lesson 1's "Before class" note and For teachers both need it: a class of 24 is six hands.
- [ ] **Lingbo:** VEX's three prices, looked at once in a browser. The comparison on The
  Problem gives $1,284.99 (the Competition Starter Kit), $18.99 (the Winch and Pulley Kit)
  and $2,149.99 (the Competition Super Kit). They came from search results and the page says
  so in three places. The pages to open:
  `https://www.vexrobotics.com/v5-competition-starter-kit.html`,
  `https://www.vexrobotics.com/276-1546.html` and
  `https://www.vexrobotics.com/v5-competition-super-kit.html`. A price that differs goes in
  `src/data/compare.ts`, in the row with `key: 'vex'`. Once they match, "from search
  results" can come out of the cells, the line under the table and the window's rule.
- [ ] **Lingbo:** titles and one-line summaries for Lessons 2 to 4. Lesson 2 still promises
  a gear train, which the hand does not have: its page says where the gears go is not
  decided.
- [ ] **Lingbo:** the published slides link for Lesson 1. "Open slides" stays hidden until
  then.
- [ ] **Lingbo:** a licence for the CAD files, before any CAD download is offered. Lesson 1's
  CAD page says the example files are on hold for this reason.
- [ ] **Lingbo:** a fuller roadmap. Team shows the four next steps from the final prototype
  poster.
- [ ] **Lingbo and Billy:** a read of the Simulator's words and questions, step 5 ("A
  parallelogram lift") above all, and a try of how it moves: too slow, too quick, or coasting
  too far.
- [ ] **Lingbo:** a look at the small finger under the homepage story's words, which is
  built as the story goes and curls at the end.

### For the team to decide

- [ ] **Pull requests 1 to 4** (Billy, 2026-10-28: the server app with real login). The site
  is a static demo and real login is a Roadmap item, so they can be closed, or left open as
  the start of that work. Billy's call.
- [ ] **Branch `nov15-hand-model`.** `main` holds the later version of the same homepage
  update. Delete it or keep it. Golam's call.

### Not checked yet

- [ ] A real phone. Phone widths were checked in headless Chrome only.
- [ ] A real Windows laptop, opening a copy of the built site with no network.
- [ ] Hover states and the page-to-page cross-fade, which a screenshot cannot show.
- [ ] How the scroll story feels under a real mouse wheel, trackpad and finger. Its poses
  were checked frame by frame; its smoothness in motion can only be judged by scrolling it.

### After the presentation

Real accounts and classrooms, the forum and showcase, a custom domain, CAD downloads, the
Intermediate track, and tuning for phones. They are Roadmap items for after 2026-12-01.

## The hand on the homepage

Since 2026-11-18. The homepage draws two things from one block of data inside `index.html`:
the whole hand in the scroll story at the top, and one finger module beside "The kit". The
block sits between two `HAND-DATA` comments and is written by `scripts/hand_motion.py`. Never
edit it by hand.

**Where it comes from.** The CAD is not in this repo. It is in `~/workspace/EG-1004 SLDP/SLDP CAD` on the
build machine. The script loads the hand Final v3 there (`Final v3/source/final3.py`; until
2026-11-23 it was hand v11), builds it with the fingers straight and the thumb at rest, and
writes out:

- every visible part as triangles, grouped into 40 rigid bodies: the palm with everything
  fixed to it (the link plate, the end cap, the electronics plate and its shell), eight
  bodies for each finger, seven for the thumb
- for a finger, a table of where its carriage, link, three segments and two coupler bars are
  at 49 evenly spaced points of the carriage's travel. The numbers are read from the function
  the CAD itself places those parts with
- the same for the thumb's own carriage, link, two segments and coupler bar
- where the thumb's swing shaft is, and the pinch pose the CAD was checked in

**What the page can move.** Four things, and no joint directly:

| In the script | What it is | Range |
|---|---|---|
| `poses[i].bend` | Finger `i`'s carriage along its lead screw. The whole finger follows. | 0 to 1 is 0 to 17.8 mm, a knuckle curl of 0 to 72.4° |
| `poses[i].pull` | Finger module `i` slid straight forward out of its socket, the one way it goes in and comes out. | 0 to 1 is 0 to 136 mm (`PULL`). A socket is 130 mm deep, so at 136 the module is 6 mm clear of the palm. The CAD checks a module pulled out as far as 130 mm; past that all of it is ahead of the palm. |
| `thumb.reach` | The thumb coming across to the index fingertip: its swing and its curl together. | 0 is at rest, 1 is the pinch: swing 58°, curl 72° |
| the finger beside "The kit" | The middle finger's `bend`, on a 7 second round. | 0 to 1 |

The data also holds the thumb module's own body, so it could be raised off its two rails
again (the CAD checks up to 60 mm). The page stopped playing that on 2026-11-18.

**What the scroll story does with them.** The four captions are Golam's. Since 2026-11-18
evening the hand does what each one says. On 2026-11-19 Lingbo asked for a new first and last
scene: the hand opens toward the visitor, and at the end it comes apart.

| Caption | Share of the scroll | The hand |
|---|---|---|
| Before any scrolling | | Lying flat, palm up and closed, in the CAD's pinch, seen from in front of the fingertips and a little to one side. It does not move until the page is scrolled. |
| HelpingHand | 0 to 13% | The hand opens and comes closer and square on: the thumb leaves first and the fingers follow, index first. It ends flat and open, the four fingers pointing at the visitor. The view does not go round it. |
| Build one finger. | 13 to 55% | One thing at a time, and nothing spins. All four finger modules rise 136 mm out of their sockets together, toward the visitor. Once every module is clear, the palm and thumb sink back and fade. Each finger loosens into a line of its parts, fingertip first. Then four become one: a wave runs from the fingertips back to the housings, and in each row the other three fingers' parts hop onto the middle finger's, rolling once on the way, its two neighbours' a beat before the far one's. Each is gone the moment it lies exactly on its twin, and the twin swells for a beat. Meanwhile the view comes in on the one that stays. Only then does the view turn to it, once, by the shortest way. It is built: the carriage, its link, and each segment and bar in turn out to the fingertip. Then it curls and opens. |
| See what moves. | 55 to 76% | The module seen from its side. Its colours drain, then each link gets its own colour back in the order the motion travels: the carriage pink, the link navy, the first segment coral, its bar yellow, the middle segment violet, its bar orange, the fingertip sky. The finger curls again as they light. Out of sight, the other three fingers are put back whole. |
| Try your own design. | 76 to 100% | The hand comes back upright with its four fingers held above their sockets. They are let go one after another and drop into the palm: each falls faster and faster, lands, lifts a hair and settles. At 87% of the scroll the whole hand comes apart, in about a second and a half, at its own pace, and the pieces tumble as they go. At the very end the parts gather into the HandiWorks mark, its two blocks in navy and its link in sky, and the mark's own shape comes up behind them. |

**The coming apart is played, not scrolled.** Every other move follows the scroll. This one
starts when the scroll reaches `BURST_AT` and then runs on its own clock for `BURST_SECONDS`,
however fast or slowly the page is scrolled. Scrolling back above `BURST_AT` runs it
backward. It goes in two stages, the way an exploded drawing is built: first the assemblies
part (the palm, each finger with its module, the thumb), then each assembly's own parts
spread along it. Each move is sprung: drawn in a little first, then out past its place and
back to it. The middle of the hand goes first. Every piece turns as it flies, fast at first
and slowing to a stop: the small ones go round more than once, the large ones only lean
(`WHIRL`). `scatter()` does this. Where a part ends up is its distance from `BURST_FROM`
times `SPREAD`, plus a push for its kind of part so parts that sit inside one another
separate (`LIFT`). The turn is the same every time: it comes from the part's number, not
from chance.

**The fingers loosened in "Build one finger."** are not the coming apart of the last scene.
`LINE` gives each link of a finger one line to travel, in mm along the finger and up out of
it: the carriage and its link lift out of the housing, the segments go along the finger, the
bars go along it and stand a little above. Nothing turns. `unbuild()` moves the links out by
`poses[i].apart`, fingertip first so nothing crosses, and home again by `poses[i].rebuilt`,
carriage first, each link starting before the last has seated.

**Four become one.** Since 2026-11-23. The four loosened fingers lie side by side: a grid of
parts, four across and eight deep (seven links and the housing). `story.merge` runs a wave
through that grid, the way a staggered grid plays in Anime.js: from the fingertips back to
the housings, row after row, and in each row the middle finger's two neighbours a beat
before the finger beyond them (`leaves()` says when a part sets off). Each part hops over
onto the same part of the middle finger: up out of its line, across in an arc, one whole turn
about the finger's length on the way, and down (`hop()`). It is not faded: it is drawn until
it lies exactly on its twin and then not at all, which cannot be seen because the two are the
same shape in the same place. The twin swells for a beat as each lands (`swell()`). `GATHER`
holds the numbers: `rows`, the share of the move between the first row leaving and the last;
`far`, how much later the far finger's part leaves; `hop`, how high a part rises, in mm, for
a neighbour and for the far finger; `beat` and `swell`, how long and how large a swell is.
Until 2026-11-23 the three fingers slid sideways onto the middle one as whole lines.

**The view's one turn.** From the held-out hand to the module's view is a turn of 111°.
`turnBetween()` makes it as a single turn about one line, the shortest way, with the depth
fading on the same curve. Setting roll, lean and bank each on its own timing, as before,
took the finger through a wobble on the way.

**The mark at the end.** `prepareMark()` cuts the logo's three shapes into 40 cells of about
the same size, one for each part. As `story.logo` goes from 0 to 1 each part flies to its
cell, is drawn the size of the cell, and takes the cell's colour. The logo's own shape, an
SVG behind the canvas, comes up as they arrive, so the story ends on the logo and not only
near it.

**The hand's colours** are set by part, in `SCHEME`. Every finger is coloured the same way,
and the colours change from joint to joint along it. Since 2026-11-21 the set is two
families and no more:

| Part | Colour | OKLCH (lightness, strength, hue) | Hex |
|---|---|---|---|
| Palm | The brand's navy | 0.34, 0.12, 262 | `#123476` |
| Housing | A quiet blue-grey | 0.78, 0.045, 242 | `#9fbcd2` |
| First segment | Deep blue | 0.42, 0.15, 264 | `#21459d` |
| Middle segment | Azure | 0.60, 0.145, 246 | `#1b86d1` |
| Fingertip | Sky | 0.77, 0.115, 226 | `#56c3ec` |
| Carriage | Brick | 0.47, 0.15, 34 | `#9d2f16` |
| Link | Burnt orange | 0.58, 0.135, 52 | `#b75f1e` |
| First bar | Amber | 0.69, 0.145, 70 | `#d38914` |
| Second bar | Gold | 0.80, 0.155, 90 | `#e4b826` |

The three segments are the cool family: they step from the brand's navy toward its sky as
they go out to the fingertip. The four parts that pass the motion along are the warm family,
blue's opposite on the colour wheel, and they step from brick to gold in the order the motion
reaches them. The reasons are in the design log entry of 2026-11-21. The thumb takes the same
colours for its own parts. `BODY_COLOUR` works each part's colour out from that once. The
trace's colours (`LIT`) are read from the same table, so when the trace lights a link it
gives the link its own colour back.

The same table is repeated in one other place, because it is a separate program: `SCHEME` in
`src/scripts/hand/view.ts`, which draws the 3D finger. Change the two together. Until
2026-11-29 there was a third copy, the bar colours at the top of `src/scripts/sim/steps.ts`.
The simulator's stage has had its own colours since that night (see [Simulator](#simulator),
"How it looks"), and its 3D finger is recoloured to match them, so the simulator no longer
follows the hand's table. To try a new colour, `oklch.com` converts between the two notations; keep
every colour inside what a screen can show.

**The hand's size and place.** There are two stages, chosen by the stylesheet.

*Stacked* (a phone, anything narrower than 896 px, and the page with reduced motion): the
canvas is the upper part of the stage and the words stand under it. `--hand-over` is 0.
The hand is sized by the canvas's shorter side, stands in its middle, and nothing below
applies.

*Beside the words* (a laptop): the words stand in a column on the left, the canvas fills
the whole stage behind them, and the stylesheet sets `--hand-over: 1` on `.home-visual`.
Since the evening of 2026-11-29 the script then gives the hand the room to the right of
the words:

- `measureWords()` measures where the words start (`INSET`, 176 px in a 1440 px window: the
  edge of the page's column) and how far across the stage they reach (`CLEAR`, 528 px
  since the words became a 22rem column on the night of 2026-11-29; 568 before). It
  measures again when the window changes size or the font arrives.
- The room starts `STAGE_EDGE.words` (48 px) after the words and ends `INSET` px from the
  window's right edge, where the page's column ends, so the white space on the two sides of
  the stage is the same. It keeps `STAGE_EDGE.nav` (18 px) from the nav and `.foot` (22)
  from the foot of the stage.
- `STAGE_BOX` has one row for each of 35 steps of the story: the box round what is drawn at
  that step, as how far it reaches left, right, up and down from the view's own middle, in
  shares of the size the view's zoom multiplies. `STAGE_BURST` is the same box for the hand
  in parts, which plays on its own clock.
- `frameStage()` works out, for the room as it is now, the largest size at which each row's
  box fits and where the picture's middle must go to put the box in the room's middle.
  `ride()` draws a smooth line through those between rows, level at a turn so that it never
  overshoots a row. `frameStage()` also sets `--hand-middle` and `--hand-level`, which
  place the shadow, the closing mark and the light behind the hand.

So the hand is not a fixed size: a scene that is tall is limited by the stage's height, one
that is wide by the room's width, and a wider or squarer window changes which. The story's
own dials and moves do not know about any of this, and a phone's story is untouched.

**To reframe a scene beside the words**, change its rows in `STAGE_BOX` and look. A larger
box draws the scene smaller. Two rows with the same box hold the size between them: that is
how the open hand (1050 to 1700), the one finger (5300 to 9700) and the others stay still
while their parts move. The whole hand before it comes apart (11050 to 11300) has a box
about a sixth larger than it needs, on purpose, so the view does not rush in.

The boxes were measured, not guessed. The story was filmed in headless Chrome at 180 steps
with `STAGE_BOX` set to one square box, `[[0,-.5,.5,-.5,.5]]`, which draws every step at
one size about the room's middle; the box round the drawn hand was read back from the
canvas at each step; and each row was given the box round every frame it has to hold,
widened until the hand stayed inside its room at every frame filmed, at seven window
sizes. Film the steps in order, each a short way from the last: a frame taken straight
after a long jump in the scroll is taken before the hand has settled, and one such frame
gave step 300 a box 7 px too narrow until it was measured again. The filming and fitting scripts were scratch files and are not in the repo: what
they did is this paragraph. After a change to the CAD's motion (`scripts/hand_motion.py`)
or to the story's moves, the boxes are stale wherever the parts now reach further, and the
sign is a part running under the words or off the stage. If the words get wider, the room
gets narrower and every wide scene shrinks with it, so nothing needs changing for that.

**The parts go on down the page, in its margins.** Below the story, a few of the same parts
lie beside the rest of the homepage in pale sky. `litterPage()` draws each part once into a
small picture of its own. Since 2026-11-25 `placeLitter()` lays them only where nothing else
is: a staggered column down each outer margin, about one every 320 px, and two small parts
each in the gap above "The kit" and the gap above the footer. That is 13 parts at 1280 px
and wider, 4 (the two gaps only) from 1000 to 1259 px, and none below 1000 px. Each part is
whole, at least 22 px from any content and 12 px from the window's edge, its drift included,
and only the fingers' links, bars, segments and carriages are used, flat side on. The
numbers are in `LITTER` beside the function. Until that day there were 112 (90 on a phone),
one to a cell of a grid over the whole page and behind its content, which sat on white
backing that cut the parts into rectangles: Lingbo agreed on 2026-11-25 to thin them. The
page is laid again when the window changes size. `driftLitter()` turns each part and moves
it a little as the page scrolls. With less motion asked for they do not move. These are not
the story's own parts: the story ends on the mark.

**Below the story** the page has three sections since 2026-11-25: "The kit" (`id="kit"`,
where "Skip animation" lands), "Try it now", and the closing lime block. The row under the
story's words, the progress and "Skip animation", fades out between 95.5% and 98% of the
story's scroll, so it no longer slides under the nav.

**The row under the story's words.** Since the last change of 2026-11-29 the progress is a
small finger (`.story-steps`, an inline drawing of four `.step` shapes) and
"Skip animation" is an arrow with no words (`.story-skip`; its name is in `aria-label` and
`title`). A `.step` cannot be seen until the script gives it the class `on`, when its
caption begins, and its colour comes from `SCHEME` (palm, P, S, T), set once at load. So
the finger is built along the row as the story is scrolled: the housing on the first
screen, and the whole finger at the last caption. Then it curls, between the two steps of
the story in `CURLS` (10,350 and the step the hand comes apart at), with the hand's own
motion: `render()` places each moving part with `link()`, from the same table as the
hand's fingers. The curled finger hangs up to 65 px below the row, in space that is empty
at the last caption; if a later change puts something there, shorten the curl in
`render()` or move it. The row is
laid out under the tallest caption and lifted by `--bar-lift`, which `render()` works out
from the captions' heights (`TALL`, measured again when the window or the font changes) so
that the row sits just under whichever caption is showing. To make the finger larger,
change the width of `.story-steps`; to change the gap to the words, `.story-bar`'s
`margin-top`.

The finger's shapes are the side outline of the CAD's own middle finger, seen with its palm
side down so that its curl goes down the page, and `scripts/finger_outline.py` writes them,
between the two `FINGER-OUTLINE` markers in `index.html`: do not edit them by hand. There
are eight, one for each part of the finger, in four groups, and a `.step` is a group. Each
part that moves is named for its row of the hand's table (`data-link`), and the outlines
are in the finger's own millimetres, which is what lets the page curl them. The script
reads `HAND_INFO` and `HAND_MESH` from
the same file, so it needs neither the CAD nor a browser, only Pillow. Its settings are at
its top: which finger (`SHOWN`, the same number as in the page), which parts make each of
the four groups (`GROUPS`), how closely the outline is kept (`TOLERANCE`, 0.3 mm) and how
small a hole is filled (`MIN_HOLE`, 6 mm2). `python3 scripts/finger_outline.py --check`
says whether the page holds what it would write.

The coming apart, the fingers loosened into lines and hopped into one, the gathering into
the mark and the litter are the things in the story that are **not motions of the CAD**. No
part of the real hand flies.

**How to change it.** The story is a list of moves in `prepareStory()`. A move takes one
dial from one value to another: `move(dial, name, from, to, start, length)`. The scroll is
13,000 steps from top to bottom, and `SCENES` says at which step each caption starts. Three
kinds of dial:

- the parts, in the table above
- the view: `story.zoom`, `story.show` (from the whole hand to the module, and the rest of
  the hand fading), `story.roll` (the view turned about the hand's length), `story.lean`
  (the fingertips tipped toward the viewer), `story.bank` (the picture turned on the screen),
  `story.spin` (the hand turned flat on its palm, which is how the view goes round it),
  `story.depth` (near things drawn larger; 0 is a flat drawing), `story.away` (the rest of
  the hand moved back into the distance), `story.side` (the module from three-quarters on to
  square from its side)
- the colours of the trace: `story.wash` and `story.trace`. The seven colours are `LIT`.
- the fingers loosened into lines: `poses[i].apart`, `poses[i].rebuilt` and `story.merge`
- the mark at the end: `story.logo`
- (The coming apart is not a dial: see above.)

`HAND_VIEW` and `MODULE_VIEW` say where the two views look from. `OFFER_VIEW` is the flat
hand the page opens on and holds out, and `BURST_VIEW` is the hand in parts. `HELD_VIEW` is the
upright hand with its fingers held above their sockets, and `LOOSE_VIEW` the one finger
while it is still a line of parts. `REST` is the step shown to a visitor who has asked for
less motion: the open hand, held out. The page follows the scroll
with a short lag (`FOLLOW` in `render()`), so a mouse wheel's steps do not show.

Keep six rules when changing the moves:

1. On the way out of the pinch the thumb leaves first, and on any way into it the fingers
   lead and the thumb arrives last. The other order puts the index fingertip through the
   thumb tip.
2. A module slides only while its finger is straight and the thumb is at rest. That is how
   the CAD checked it.
3. List each dial's moves in the order they happen, and do not let two moves of one dial
   overlap. A dial takes its latest move that has begun.
4. The hand comes apart only when it is whole and open: every module in, every finger
   straight, the thumb at rest. So `BURST_AT` comes after all of those moves have ended. The
   parts spread over the stage only once it is fully apart.
5. The palm and thumb move back (`story.away`) only once every module is fully out of its
   socket. Before that, moving back would carry the palm through a module.
6. A finger loosens into its line only when its module is out and it is straight. The
   other three hop onto the middle one (`story.merge`) only once they are loose, and the
   view turns (`story.show`) only once they have arrived.

**When the CAD changes.** With the CAD environment, from the repo folder:

```
~/.venvs/sldp-cad/bin/python scripts/hand_motion.py --check        # 1 minute
~/.venvs/sldp-cad/bin/python scripts/hand_motion.py --check-path   # 10 minutes
python3 scripts/finger_outline.py                                  # the small finger under the homepage's words, a few seconds; needs Pillow
~/.venvs/sldp-cad/bin/python scripts/step_to_glb.py                # The Kit's two models, 6 seconds
~/.venvs/sldp-cad/bin/python scripts/finger_steps.py               # Lesson 1's five step models, 4 seconds
npm run build
npm run shots -- hand /
npm run shots -- models /kit/ /lessons/beginner/01-finger-module/cad/ --steps
```

The first two rebuild the moving hand, and the third redraws the small finger under the
story's words from it. The next two rebuild the still models, which are
separate files in `public/models/`: for a new hand, name its file in `MODELS` at the top of
`scripts/step_to_glb.py` and check its lists of part names, and read the five step pictures
against the lesson's words. Then change by hand what no script writes: The Kit's captions
and numbers (`src/pages/kit.astro`) and the finger's length in Lesson 1.

For a new hand, first change `HAND` and `LABEL` at the top of the script, name the hand's
file in `load_cad()`, and bring the lists of part names under them up to date. The script
stops and names any part it does not know. Then read `finger_tables()`: it asks the finger
module for its pose, and two hands' finger modules need not answer the same way (hand v11's
and Final v3's do not). `--check` is the test that it was read right.

- `--check` builds the CAD at five other poses and compares every exported part, moved by
  the tables, with the CAD's own. It writes nothing if any part is more than 0.2 mm off. On
  2026-11-18 the worst was 0.04 mm.
- `--check-path` builds the CAD at 35 poses on the way into the pinch and intersects the
  thumb with the index and middle fingers and the palm. On 2026-11-18 nothing touched on the
  way, and at the pinch the two tips met by 0.3 mm³, which is the grasp.

Both were run again on the evening of 2026-11-18, after the scroll story changed: every part
within 0.04 mm in the five poses, nothing touching in 34 poses on the way into the pinch, the
tips meeting by 0.28 mm³. The data they rebuilt from the CAD was the same, character for
character, as the block in the page.

On 2026-11-23, for Final v3: every part within 0.04 mm in the five poses, nothing touching
in 34 poses on the way into the pinch, the tips meeting by 1.76 mm³.

Neither check reads the page's script. What ties the page to them was checked when the scroll story was written: the
page's own placement of every part was compared with the script's, and the story was sampled
for the rules above.

**What is not shown.**

- The two screws that hold a finger module to the palm, and its motor's two leads. On the
  page the module slides out with nothing to undo.

- The lead screws do not turn. A finger's housing is drawn as the CAD has it, one solid
  bar standing in for Lingbo's two printed halves, with no screw inside it.
- Parts that cannot be seen are left out: the motors, the boards under the electronics
  shell, the screws inside the palm.
- One nut on the thumb sits 0.4 mm off, because the CAD does not turn it with either of the
  two links it joins.
- Final v3 has not been printed. Its carriage and lead screw are not in the CAD yet: the CAD
  takes an earlier carriage, and the 17.8 mm of travel and the 72.4° follow from that. The
  page shows what the CAD says, not a measured hand.

## Simulator

`/lessons/simulator/`, a page of Lessons since 2026-11-29: reached from the Lessons page,
the footer, Home, Lesson 1's "Change it" step, and the "Simulator" section of the student
dashboard. It opens for anyone. Until that day it was `/dashboard/student/simulator/` and
opened only for the student role. Seven guided steps for Lesson 1, since 2026-11-29 (six
until then). It is marked "First version" since the review of that night ("Demo" is kept for
the Classroom demo).

| Step | What it is |
|---|---|
| 1. A see-saw | A lever on a pin, and where the pin is |
| 2. Two see-saws and a rod | A rod carrying the motion from one lever to the next |
| 3. A four-bar | A crank that goes round and a far bar that rocks. Lesson 1's "Change it" links here |
| 4. A six-bar | A second loop hung on the first |
| 5. A parallelogram lift | The four-bar and the six-bar with opposite bars the same length: a lift that keeps its load level. Two buttons choose which. Added 2026-11-29 |
| 6. A double reverse four-bar | Two parallelograms folding opposite ways: the platform goes straight up |
| 7. The finger of the hand | The CAD's own finger, lit one loop at a time, with the 3D finger under it |

| File | What |
|---|---|
| `src/pages/lessons/simulator.astro` | The page: its markup and its styles (every class starts with `sim`). |
| `src/scripts/sim/steps.ts` | Steps 1 to 6. Each is a title, two short paragraphs, what to notice, one question, and a small machine worked out with circles. A step may have buttons for the one thing to change (`choices`) and a sentence about the choice that is showing (`says`): step 5 does. Since the review of 2026-11-29 a step also has `todo` (one instruction, shown above the drawing on a narrow screen), and may have `plain` (a plain name for the Lessons page), words for its sliders' values (`input.text`, `setting.text`, read by a screen reader) and a `question.hint`; `UNIT` is the unit the readouts carry. The stage's bar colours are at the top of this file. |
| `src/scripts/sim/finger.ts` | Step 7, always the last: the finger of the hand, with its pins found from the CAD's tables. Its buttons and their sentences name steps 1, 3 and 4 by number. |
| `src/scripts/sim/sim.ts` | What the page does: draws the machine, follows the pointer, plays the motion, marks the answers. "How it moves", below, is here. |
| `src/scripts/hand/view.ts` | The 3D finger under the last step's drawing. |

**How it looks** (since the night of 2026-11-29). The stage is the theme's navy with a hairline
grid, and what is drawn on it is what the theme puts on navy. None of it is the hand's own
colour table.

| What | Colour | Where it is set |
|---|---|---|
| Bars that swing on a pin: the first, the middle one, the last | Sky `#70D0F0`, sky half way to white `#B5E6F7`, white | `SEGMENT_1`, `SEGMENT_2`, `SEGMENT_3` in `steps.ts` |
| A rod, which carries the motion from one bar to the next | An outline in sky. Make one with `rod(points)` | `ROD_INK` in `steps.ts`; `hollow` on the bar |
| The frame (dotted), a tower or a base | A soft blue-white, `#9FB2DC` | `FRAME` in `steps.ts` |
| What is moved or watched: the handle, a lift's load, the finger's carriage | Lime, the site's highlight | `.sim-handle` and `.sim-load` in the page's styles; `CARRIAGE` in `steps.ts`; `load` on the bar |
| A part of the finger that is not lit | Navy a little raised, `#3F5A99` | `PALE` in `steps.ts` |
| Pins, labels, traces, the grid | White and navy from the theme's tokens | `.sim-joint`, `.sim-fixed`, `.sim-label`, `.sim-trace`, `.sim-stage` in `simulator.astro` |
| The 3D finger | Each link the colour its bar has in the drawing, a deeper sky for rods | `WEARS` in `sim.ts` |

A new step uses these and no others. A bar that swings is solid and a rod is an outline in
every step, so the finger at the end is read with what the first six steps taught.

**To add a step,** add one more `Step` to the list at the end of `steps.ts`: its words, the
range of the part the student moves, the one thing they can change, `draw` (where every bar
is for one position) and `follow` (which position a pointer asks for). The page's
buttons and its counts come from that list, and so do the Lessons page's list of steps and
its "7 steps". Since 2026-11-29 nothing in `sim.ts` holds the number of steps. What does
not follow by itself: the word "Seven" in six sentences (the Simulator page twice, the
Lessons page, For teachers, the student dashboard twice) and in Home's simulator card in
`index.html`; and a link to a step by its number, of which the site has one, Lesson 1's
"Change it" to `#step-3`. A step added before step 4 moves that link and the three numbers
`finger.ts` names.

**To change a step's wording,** edit its `title`, `body`, `notice` and `question` in the same
place. Nothing else holds a copy.

**How it moves** (since the thirty-ninth commit, of 2026-11-29; the top of `sim.ts` says the
same in fewer words). Nothing on the stage changes in one frame, and no
library does it.

- A step has a place it is asked to be (`inputs`, `settings`) and a lag behind that place.
  A spring with no bounce brings the lag to nothing (`settle`). What is drawn is the place
  plus the lag (`shown`).
- `aim(value, glide)` asks for a place. A drag asks without `glide`, so the handle stays
  under the pointer. A jump asks with it, and the difference goes into the lag: a press away
  from the handle, a click on a slider's track.
- Two lengths, as Apple's springs are given: `FOLLOW`, 0.25 s, to catch up with a jump, and
  `MORPH`, 0.5 s, for a change worth watching (one choice turning into another, a machine
  gliding into place the first time its step opens).
- A step with choice buttons is drawn with `shares`: how much of each choice is showing. The
  old one's share falls as the new one's rises, so the lift's six-bar grows out of its
  four-bar and one view of the finger fades into another without passing through the views
  between. A new step with buttons has to draw itself for shares that are part way.
- Let go while moving and the part coasts (`coast`), a crank for longer than a part with two
  ends. Play has a rate that eases between 0 and 1 (`rate`).
- One loop (`tick`) does all of it once a frame and stops when nothing is moving. The stage's
  elements are kept and their attributes changed (`keep`); they are not made again.
- A key is not eased: `e.detail > 0` tells a pointer's click from a key's. With "reduce
  motion" set nothing is eased either.
- The fades of the words, the answers and the step buttons are in the page's styles and in
  `enter`, with the site's own easing, `--ease-out-expo`.

To check it with no display, the page leaves `window.helpingHandSim`: `shown()` is what is
drawn this frame, `moving()` whether the loop is running, `paint()` draws once.

**If the CAD renames a finger link,** the last step stops with a message that names the pair it could
not find. The pairs are listed at the top of `finger.ts`.

## Theme

Agreed 2026-11-17. The look comes from the team's SLDP poster. The poster image itself is not
in this repo; everything the site needs from it is written down here.

There are two posters, and both pictures sit in the repo folder on the build machine without
being in git (`.gitignore` names them). `reference poster/reference-poster.png` is the poster
of 2026-11-17, which the look and the words below were taken from.
`Final Prototype Poster.png` is the final prototype poster, uploaded by Lingbo on 2026-11-24.
Its look, logo, tagline, names and objectives are the same. What it changed: a cost estimate
in place of the testing table, a new circuit diagram, four numbered next steps in place of the
dated timeline, new CAD pictures (Final v3), and the wording of three paragraphs. The last
four subsections of this section record the first three.

One look across the whole site: the homepage (`index.html`) and every inner page. The inner
pages take it from `src/styles/global.css`. The homepage carries its own copy, written by
hand inside `index.html`: change one and change the other.

### Colours

Sampled from the poster.

| Token | Value | Use |
|---|---|---|
| `navy` | `#133476` | bands, section labels, table header rows, primary buttons, links, headings on white |
| `white` | `#FFFFFF` | page background, text on navy |
| `panel` | `#F5F5F5` | quiet panels and rows on the white page |
| `edge` | `#ECEEF2` | hairline borders, dividers |
| `lime` | `#E5FEC3` | the highlight, for results only: a cell that holds a result, a total, a right answer, "done" and "live". Since 2026-11-25 a note or a tip in a lesson is an outlined box, not a lime one, and since 2026-11-30 that holds everywhere: an empty cell, a row's name cell and a notice (`.note`) are never lime. Two things keep lime that are not results: the simulator's handle and load, and the homepage's closing block |
| `sky` | `#70D0F0` | the accent, on navy only: big numbers, the logo mark, small decorative strokes |
| `ink` | `#000000` | body text |
| `rule` | `#595959` | the thin rule beside a section label; captions, sources and small secondary lines at 14px; anything that is "not yet". Never a sentence at body size (since 2026-11-30) |

Contrast, measured:

| Pair | Ratio | Verdict |
|---|---|---|
| white on navy | 11.8:1 | any text |
| navy on white, on panel, on lime | 11.8:1, 10.8:1, 10.8:1 | any text |
| rule grey on white | 7.0:1 | any text |
| sky on navy | 6.7:1 | any text |
| sky on white | 1.8:1 | never text; decoration only |

Light only. There is no dark mode. Navy bands are part of the light theme.

Since 2026-11-30 four more names in `:root`, none of them a new colour. `--navy-raise` is
white 14% in navy: a raised surface or a hover on navy (it replaced mixes of 10%, 14% and
16%). `--navy-fill` is navy 22% in white: a data fill on white, as in the "How we compare"
window. `--wire-power` (`#9D2F16`, the code's brick) and `--wire-signal` (`#1B86D1`) are the
two wire colours the circuit on The Kit and the wiring drawing in Lesson 1 share; the
battery's wire was orange in one and brick in the other.

Since 2026-11-25 three more colours appear on the inner pages, all taken from the hand's own
colour table (`SCHEME` in `index.html` and `src/scripts/hand/view.ts`), so the pages and the
hand read as one product. They are set once, in `:root` in `src/styles/global.css`.

| Token | Value | From the hand's | Use |
|---|---|---|---|
| `--part-cad` | `#55C3EC` | fingertip | the CAD part of a lesson: its number wherever it is shown, and the strip under its page's title. Navy ink on it, 5.8:1 |
| `--part-hardware` | `#B75F1E` | link | the Hardware part, the same way. White ink on it, 4.6:1 |
| `--part-software` | `#E4B826` | bar | the Software part, the same way. Navy ink on it, 6.2:1 |

Code in a lesson is coloured from the same sources (`--astro-code-*` in `global.css`): navy
for keywords, the theme's grey for comments, the hand's carriage brick `#9D2F16` for numbers
and constants, its first-segment blue `#21459D` for functions, and its link orange darkened
to `#8F4712` for text in quotes. Each is 6:1 or better on the grey panel. Until 2026-11-25
the code used a stock editor theme, and two of its colours were under 4.5:1.
Since 2026-11-30 the notes at the end of each line of Lesson 1's program (the `CodeNotes`
block) are black, not grey: they are what the lesson asks the student to read. A comment in
any other code keeps the grey.

### Type

One family: Inter, self-hosted, no other typeface. One copy of the font files lives in
`public/fonts/` and both the homepage and the inner pages load it from there.

- Three weights, as on the poster: 400 for text, 600 for section labels and small headings,
  700 for titles and for the words that matter. Nothing heavier, and no 500.
- **Five sizes, and no others** (since 2026-11-25; the site had 23). They are tokens in
  `:root` in `global.css`, and Tailwind's own sizes are switched off, so `text-lg` and its
  like do nothing: the utilities are `text-display`, `text-statement`, `text-lead`,
  `text-body`, `text-small` and `text-label`.

  | Token | Size | For |
  |---|---|---|
  | `--t-display` | 36 to 56px | page titles, the big numbers in a stat panel |
  | `--t-statement` | 24 to 30px | the sentence that leads a section; a heading inside a lesson |
  | `--t-lead` | 18 to 20px | ledes, small headings |
  | `--t-body` | 17px | anything read as a sentence, 1.6 line height, about 70 characters to a line |
  | `--t-small` | 14px | tables, buttons, the nav, the footer, captions and sources |
  | `--t-label` | 13px | the boxed label, status labels, code |

  The homepage's first screen and its four scene headings keep their own larger sizes.
- Page titles: 700. White on a navy band; navy on the homepage's light stage.
- Section labels: 600, uppercase, white on a navy box, 13px.
- Text on white is black, and since 2026-11-30 that is every sentence at body size: an
  answer, the note beside a name, what a thing is. Until then grey carried 27% of the words
  on the demo path. Grey is for captions, sources, small secondary lines and what is "not
  yet". On navy the same split is white and soft white.
- Headings, the sentence that leads a section and links are navy. A link is always
  underlined (`.link`), because a heading beside it is navy too.
- A small heading at 20px is 600: a card's title, a step's name, the title of a row that
  opens.
- Numbers that matter (stats, counts): large. Sky at 600, white at 700.
- No monospace labels. Code blocks in lessons use the system monospace stack.

### Building blocks

These are the poster's own parts. Every page is assembled from them.

- **Band.** Full-width navy block with white text. The page header, the footer, and at most
  one more band per page.
- **Logo.** The HandiWorks mark from the poster: two white blocks and a `sky` link. On navy
  bands only. Traced from the poster image until the logo file arrives.
- **Section label.** White uppercase text in a small navy box (13px), on a 1px `rule` line
  that runs to the right edge of the column. Starts every section and names it. One size
  everywhere; until 2026-11-25 it was 22px with a 2px rule, and nearly as loud as the
  sentence under it.
- **Statement.** The sentence under the label, 30px bold black: it is the section's heading,
  and it makes the claim. Lingbo chose on 2026-11-25 that the sentence leads and the label
  only names.
- **Two layouts.** A section is full width, or `split`: its statement and words in the
  narrower left column (5 of 12), and the thing they are about, a table, a list, a model or
  a drawing, in the wider right one (7 of 12). Every rule, table and box ends on the same
  right edge, and sentences keep a measure of about 70 characters (`measure`). Lessons and
  dashboards, which are worked in, use a main column with a sidebar (`with-aside`).
- **Rows.** A ruled list of name and note (`rows`): parts, what you need, questions, lessons
  to come. The rules run the full width and the note keeps its measure.
- **Contents** (`jump`, `contents-list`), since 2026-11-29, on the Lessons page. `jump` sits
  under the page's title: "On this page", then a link down to each section with one fact
  about it. `contents-list` is what is inside one thing, as numbered lines that are links:
  a lesson's three parts with their minutes, the simulator's seven steps. Every link is
  underlined, and nothing is folded away. `lesson-list` is every lesson as a row in the two
  columns of `split`.
- **A row that opens** (`more`). For what most readers do not need: The Kit's circuit and
  specifications, The Problem's research and sources. Closed until asked for.
- **Closing band** (`band-close`). The navy band that ends a selling page with its one
  action: "Request a kit" on The Kit, For teachers and Team. Since 2026-11-30 those three
  are one component, `ClosingBand.astro`: a label ("Talk to us" unless given), a statement
  at the left, the words and the button at the right, and the line of four addresses when
  `addresses` is set. The Problem's band is its own: two numbered points with its two
  buttons under them. The footer's "Request a kit" is outlined, so the band's is the one
  filled button at a page's foot.
- **Panel.** `panel` grey block for supporting text.
- **Stat panel.** Navy block. Top to bottom: small uppercase caption, big number, what it
  counts, a round-ended bar as long as the number, source. The number the page argues
  against is `sky`; the one it argues for is white. A bar is drawn only for a percentage,
  at its true share of a track (since 2026-11-30).
  Several figures share one block, split by hairlines.
- **Result table.** Navy header row with white text, `lime` cells for the results, thin grey
  lines between all cells. Lime only where a cell holds a result: not an empty cell, and not
  the name that starts the row.
- **Numbered point.** Navy circle with a white number, sitting on the left edge of a `panel`
  row. Numbered circles come in two sizes: 44px (a numbered point, a step of the rail, the
  simulator's steps) and 28px (a line of a contents list, a sidebar, a step in a lesson's
  text).
- **Timeline.** A navy line with small open circles. On a wide screen the date and the text
  swap sides from one step to the next, as in the poster's "Next steps".
- **Buttons.** Primary: navy fill, white text. Secondary: 1px navy border, navy text, white
  fill. On a navy band the same two classes flip: white fill with navy text, and a white
  outline. All 14px. Which is which, since 2026-11-30:
  1. Filled is the one way onward from a block (a section, a band, a row of cards): at most
     one in a block.
  2. Outlined is the second choice beside a filled button, a way back, and anything that
     acts on this page.
  3. A right arrow on every filled button that opens another page of the site, and on no
     outlined button. A left arrow on a way back. The out-arrow on a button that leaves the
     site.
  4. No arrow for mail ("Request a kit"), an action in place, or a download.
  5. A button that cannot be pressed is dashed grey on the grey panel, whether it carries
     `disabled` or `aria-disabled`.
  The first screen of the homepage is the one place the rule is not applied: its "See the
  kit" is inside the story and has no arrow.
- **Status line** (`status-line`). The one line under a page's title: the status label,
  then a short sentence in `meta`. One form on every page since 2026-11-30; the dashboards
  carry theirs in the grey strip under the band.
- **A note** (`note`). The one thing on a page that needs saying, in an outlined box, the
  same box a lesson's aside is. Not lime.
- **Smaller pieces**, since 2026-11-30. `section-tight` opens a page that is worked in (the
  simulator, the dashboards) 40px under its band. `split-lead` keeps the left column of a
  split in view while a tall right column scrolls (The Kit's cost). `ruled` is a plain ruled
  list, a navy rule on top and a hairline under each row, for a list that is not name and
  note. A link to a section lands with its label 48px under the nav.
- **Spacing inside a section.** Label to what follows 28px; statement to its paragraph
  20px; statement or paragraph to the block they are about 32px; one block to the next
  48px.
- **Status labels.** Three words in one look, a navy outline: Prototype, Demo, Coming soon.
  They stay, because the site is a mock and says so, one to a page, under its title. Lime is
  kept for "Live", a lesson the team has signed off. "Demo · subject to change" is Lingbo's
  wording of 2026-11-24 for Lesson 1 (`DEMO_LABEL` in `src/lib/lessons.ts`): a lesson shows
  it until `reviewed: true` is set in its frontmatter. Until 2026-11-25 there were eight
  looks, among them "Demo data", "Draft", "Teacher view" and a dashed "Coming soon".
- **Lesson parts.** CAD, Hardware and Software each wear one colour of the hand (see
  [Colours](#colours)): on the part's number wherever it is shown (Lessons, a lesson's
  overview and sidebar, For teachers, the student dashboard) and in a strip under the title
  of the part's page. Set `data-part="cad"` (or `hardware`, `software`) on the element.
  Since 2026-11-30 the number keeps its colour whatever the part's state and whichever page
  it is on; a part not started is told by its dot and its word.
- **Stills.** Where a header shows the hand without a viewer it uses a picture rendered from
  the same models: `public/images/hand-final-v3.webp` on For teachers and
  `finger-final-v3.webp` on Lessons, on the navy band, wide screens only.
  `scripts/model-stills.mjs` renders them again when the models change.

### Shape and motion

- **Square corners.** Every block, button and label is a rectangle, as on the poster. Circles
  are kept for numbered points, timeline nodes and status dots, and a stat bar has round
  ends, as on the poster.
- **One heading per section, and it is the sentence.** The boxed label names the section and
  the statement under it leads. Never add a second small line, and never set a label and a
  statement at nearly the same size, which is what the pages did until 2026-11-25. Inside a
  lesson a heading is a plain heading on a hairline: the boxed label is for the sections of
  a page, not for the steps of a lesson.
- **Lines draw.** The one motion on the site. A section label's box and rule, and the bar in a
  stat panel, extend from the left as they come on screen. A percentage draws its bar to that
  length. Nothing else animates in.
  Since 2026-11-24 The Problem is the one exception, at Lingbo's request: its numbers count
  up, its table arrives row by row and it has a moving drawing, all made with Anime.js
  (`src/scripts/problem/motion.ts`). No other page uses it.
- **Page to page.** The nav holds still and the rest cross-fades, in browsers that support it.
- **The hand.** On the homepage the hand and the single finger move only the way the CAD
  says the real ones do: see [The hand on the homepage](#the-hand-on-the-homepage).
- **Reduced motion.** All of the above switch off when the reader has asked for less motion:
  the hand holds still, open, and the single finger holds half curled. Everything else is
  visible without scripting.
- **Arrows are drawn**, never typed: the font file has no arrow characters. Inner pages use
  the `Arrow` component; the homepage uses a small inline SVG.
- **Focus.** A 3px navy outline with a 2px gap on white, white on navy.

Every block is shown at `/styleguide/` on the built site.

### Words from the poster

Use these as written here. They are the team's own words, with two spelling slips on the poster corrected.

- **Tagline:** Putting Robotics Within Every Student's Grasp
- **Product, one paragraph:** HelpingHand is a modular robotic hand that students CAD, wire,
  and program themselves. Paired with an interactive education interface, students learn
  mechanics, circuits, and coding concepts one lesson at a time without following a finished
  kit.
- **Goal:** to transform how robotics is taught in the classroom, fostering the highest level
  of creativity while prioritizing accessibility.
- **Background:** Popular robotics kits for young students can be extremely costly, creating
  a high barrier for entry for schools that want to invest in engineering programs. 3D
  printers provide an affordable alternative that allows multiple students to print an
  unlimited number of parts.
  The final poster of 2026-11-24 ends the paragraph differently, and The Problem opens with
  its two sentences: "Popular robotics kits for young students can be extremely costly,
  creating a high barrier for entry for schools that want to invest in engineering programs.
  Furthermore, many existing robotics kits are uninspired, having students follow a manual."
- **Objective 1:** Provide a scalable framework that evolves alongside the learner.
- **Objective 2:** Offer an affordable and accessible alternative to traditional robotics
  kits (FIRST, VEX, LEGO, etc.)
- **Website, one line:** a showcase of the product design along with interactive lessons
  designed to allow teachers to assign and monitor student work, or alter the curriculum.

Team and roles:

| Name | Role |
|---|---|
| Billy Jin | Programming Lead |
| Golam Khan | Design Lead |
| Clarence Li | Circuitry Lead |
| Lingbo Zhang | Project Manager |

### Figures from the poster

A figure goes on the site only with a source a reader can open. All three were checked on
2026-11-17.

| Figure on the poster | On the site | What the check found |
|---|---|---|
| 18% of students with no tech opportunities at school plan to pursue a tech degree in college, against 42% with them | Yes, on The Problem, worded as the report words it. Since 2026-11-24 it is a row under "Evidence", not the page's lead | Confirmed. It is about computer science, not "tech": 42% of students who say their school offers computer science classes plan to study it in college, against 18% of those whose school does not. Gallup with Amazon Future Engineer, "Developing Careers of the Future", 2021, printed page 14: 4,116 US students in grades 5 to 12. The poster's wording ("tech opportunities", "tech degree") is looser than the report's. |
| Over 250,000 high school students participate in robotics competitions annually | No | Not found in any primary source. What the sources do say: FIRST Robotics Competition, more than 93,000 students (grades 9 to 12, worldwide, 2025 season); FIRST Tech Challenge, more than 109,000 (ages 12 to 18, 2024-25); REC Foundation, 316,271 students across all grades (2024-25). |
| A $500 robotics kit | No | Not a list price of any kit found. Makeblock's mBot Ultimate is $399.99 from the maker and $495 at one reseller. The Problem page carries sourced prices instead (VEX IQ kit $479.99, LEGO class bundle $3,499). |

### Product testing, from the earlier poster

No longer on the site. The poster of 2026-11-17 had a "Product testing" table: two motors run
one at a time and together, clockwise and counterclockwise. The Kit showed it as "Testing so
far" until 2026-11-24. The final prototype poster has a cost estimate where that table stood
and no testing table, so the section was taken off The Kit. The table itself is in the history:
see `src/pages/kit.astro` at commit `7360977`.

### Cost estimate, from the final poster

The final prototype poster's table, which is the same as the picture Lingbo uploaded on
2026-11-24 as "Current Final Prototype Cost Table.png". The Kit shows it under "What it costs".

| Item | Cost (unit) |
|---|---|
| Arduino Mega 2560 | $22.99 |
| Battery | $24.99 |
| IMU | $18.00 |
| Adafruit Motor Shield (x2) | $19.95 |
| DC Motors (x6) | $1.16 |
| 3D Prints | $15.00 |
| Contingency (20%) | $25.57 |
| TOTAL | $153.41 |

The column is the price of one. The total uses the quantities: two shields are $39.90 and six
motors are $6.96, which makes $127.84 of parts; 20% of that is $25.57; together $153.41.

### Circuit, from the final poster

The Kit shows this as a diagram, `src/components/CircuitDiagram.astro`, redrawn by hand from
the poster picture in the site's colours. Everything in the drawing is on the poster's diagram:

| Part | On the poster | Connected to |
|---|---|---|
| Arduino Mega 2560 | drawn with an ATmega2560 chip | everything below |
| Motor Shield A | address `0x60`, outputs M1 to M3 | the shared I2C bus; Motor 1, 2, 3 |
| Motor Shield B | address `0x61`, outputs M1 to M3 | the shared I2C bus; Motor 4, 5, 6 |
| IMU | "I2C + power", "SDA 20 · SCL 21" | the shared I2C bus |
| Buttons | two | one signal wire each to the Arduino, and ground |
| Wi-Fi module | marked "(proposed)", "UART1 + power", "Module TBD", dashed outline | the Arduino |
| Battery | "7.2 V VEX BATTERY", "Motor supply" | VM+ on both shields, and ground |
| Common GND | one rail | the Arduino, both shields, the battery |

The poster does not say which motor drives which finger, which pins the buttons use, or which
IMU it is, so the drawing does not either. The earlier poster's diagram showed the same six
motors, two shields and two buttons; the IMU, the Wi-Fi module and the named battery are new.

### Next steps, from the final poster

The Team page's "Roadmap" section shows these four, in these words, as numbered points. The earlier poster's
"Next steps" was a timeline of dates from 8 to 23 November, all now past.

1. Feedback on Lesson 1 and Design
2. Scale size of hand down by ~50%
3. Finalize website backend
4. Draft next lessons 2-4
