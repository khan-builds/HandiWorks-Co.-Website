# HelpingHand by HandiWorks Co.

**Putting Robotics Within Every Student's Grasp**

HelpingHand is a modular robotic hand that students design, wire, and program themselves.
Paired with an interactive education interface, students learn mechanics, circuits, and
coding one lesson at a time, not by following a manual. It is for learners aged 11 and up.

This repository is the HelpingHand website: the product, the lessons, and a demo of how a
teacher and a student would use them.

**Live site:** https://khan-builds.github.io/HandiWorks-Co.-Website/

## Team

| Name | Role |
|---|---|
| Billy Jin | Programming Lead |
| Golam Khan | Design Lead |
| Clarence Li | Circuitry Lead |
| Lingbo Zhang | Project Manager |

Founded at NYU Tandon, 2026, as a Semester-Long Design Project.

## What the site is today

A static demo. There are no accounts, no database and no server.

- **Classroom demo** (the page at `/signin/`) has two buttons, "Explore as a teacher" and
  "Explore as a student". They set a role in the browser and nothing else.
- **Dashboards** show a fictional class with made-up students.
- Anything not finished is labelled once on its page: a prototype, a demo, demo data, or
  coming soon.

Real accounts, classrooms and progress tracking are planned. Nothing of them is built.

## Pages that still need review and updating

As of 2026-11-25. A page not listed here has no known work waiting.

| Page | What it still needs |
|---|---|
| Every page | On 2026-11-25 the length, layout and type of every page changed (shorter pages, one heading per section, five type sizes, the hand's colours on the lesson parts). The new look has only been seen in still pictures from headless Chrome: it needs one look in a real browser on the laptop that will show it. The phone layout was not reworked, apart from The Kit no longer running off the right edge. |
| Home | The 3D hand is the team's current CAD, Final v3 of 22 Nov 2026, which has not been printed. Since 2026-11-29 the hand is drawn as large as fits beside the words on a laptop, scene by scene, inside the page's column so that the white space on the two sides matches (the first screen's hand is a sixth larger than it was; the open hand and the single finger are about 13% smaller); since that night the words on a laptop are a narrower column with each scroll heading on one line at 38 px, which makes the hand 6% larger again; a phone shows what it did. The scroll animation, and this new sizing of it, have only been judged from still frames: they need watching in a real browser, at the window size the demo will use. |
| The Problem | VEX's three prices in the comparison ($1,284.99, $18.99 and $2,149.99) came from search results on 2026-11-29, and the page says so: VEX's store does not open for the tool the prices were checked with, so someone has to look at them once in a browser. The ratings behind "How we compare" have not been read by the team. The animations have only been seen in headless Chrome. |
| The Kit | The two models and the specs beside them are Final v3's. The printed parts are a list under "The hand" (since 2026-11-30; the section "What one hand is made of" is gone), and the list says what is printed and not who prints it: that is not decided. The circuit and the specifications are one row that opens. The circuit diagram is redrawn from the team's final prototype poster and has not been checked by the team. |
| Lessons | Rebuilt on 2026-11-29 as the front page of a section that holds the Simulator and For teachers; the new page has only been seen in still pictures. Lessons 2 to 4 have no final titles or summaries. The intermediate track is one sentence until it has a lesson. |
| Lesson 1 (overview, CAD, Hardware, Software) | Every page of it says "Demo · subject to change". Since 2026-11-24 its hardware and software parts teach one DC motor on the motor shield, as the hand has. That rewrite, and the program it gives (`public/downloads/lesson-1-finger.ino`), have not been read by the team, compiled or tried on a finger. There is no wiring picture and no slides link. |
| Lessons, "For teachers" | New on 2026-11-24, and a page of Lessons since 2026-11-29. "What you need" lists hex keys only for tools: nobody has said whether anything is soldered. It has no grade band, no standards and no terms for getting a kit: the team has not decided them. Its five answers are worth one read by the team. |
| Lessons, "Simulator" | A page of Lessons since 2026-11-29; it opens for anyone. A demo: seven guided steps for Lesson 1, from a see-saw to the finger of the hand. Its wording and its questions have not been reviewed, and the words of step 5, "A parallelogram lift", added on 2026-11-29, are Claude's and have not been reviewed either. That step is on `LZ-C5.2` and not in `main`. |
| Team | Photos and bios are missing; the page shows initials. Since 2026-11-25 the roadmap is a section of this page: the four next steps from the team's final prototype poster. A fuller roadmap has not been written. |
| Every page | The logo is traced by hand from the team poster until the real file arrives. |

The full list, with who owes what, is in `docs/README.md` under "To do".

## What is in this repository

| Path | What |
|---|---|
| `index.html` | The homepage with the scroll-driven 3D hand. One hand-edited file; it has no build step of its own. The hand's shape and motion inside it are written by `scripts/hand_motion.py`. |
| `src/pages/` | Every other page: The Problem, The Kit, Lessons (`lessons/`, which holds the lessons, the Simulator and For teachers), the classroom demo (`signin.astro`), the two dashboards, Team. The roadmap is a section of Team; `roadmap.astro` only sends an old link there. |
| `src/content/lessons/` | Lesson text. One folder per lesson, with a CAD, a hardware and a software part. |
| `src/data/` | `evidence.ts`: every figure on The Problem page with its source. `compare.ts`: The Problem's comparison of five options and HelpingHand, the 49 mechanics concepts it is rated on, and the team's cost table. `ratings.ts`: every rating, with the page it was read on. `kit.ts`: the parts of one hand, printed and bought, and what a classroom needs besides. `mock.ts`: the fictional class for the dashboards. |
| `src/components/`, `src/layouts/`, `src/styles/` | Shared nav, footer, page shell and styles for the inner pages. |
| `src/scripts/` | What the pages run in the browser: `sim/` is the simulator's seven steps, and `hand/view.ts` draws the 3D finger under the last of them. `problem/` is The Problem's motion, made with Anime.js. |
| `src/pages/hand-data.js.ts` | Hands the homepage's hand data to the inner pages as `/hand-data.js`. |
| `public/` | Files served as they are: 3D models, fonts, downloads (Lesson 1's sketch), and `images/`, two stills of the hand and the finger for the headers of For teachers and Lessons. |
| `scripts/` | `check-homepage.mjs` checks the homepage's scripts before a build. `screenshots.mjs` takes review screenshots. `model-stills.mjs` renders the two stills in `public/images/` from the 3D models. `hand_motion.py` exports the homepage's moving hand from the CAD: its parts and how each one moves. `finger_outline.py` traces the small finger under the homepage story's words from that hand (run it after `hand_motion.py`). `step_to_glb.py` exports the still hand and finger models on The Kit page from the CAD. `finger_steps.py` cuts Lesson 1's five step models from that same finger. `stl_to_glb.py` made the step models the lesson had before, from the `version-1` branch, and is kept as the way back. |
| `docs/README.md` | One file: where the site stands, the to-do list, the log of design changes, the theme (colours, type, building blocks, the wording from the team poster), and the plan with its prompts. |
| `.github/workflows/deploy.yml` | Builds and publishes the site on every push to `main`. |

## Run it

Needs Node 22.23 or newer.

```bash
npm install
npm run dev       # http://localhost:4321/HandiWorks-Co.-Website/
npm run build     # checks the homepage, then builds everything into dist/
npm run preview   # serves dist/ the way the live site is served
npm run check     # type check
```

The site lives under `/HandiWorks-Co.-Website/` because that is its GitHub Pages path.

Review screenshots, at laptop and phone width, of the built site:

```bash
npm run build
npm run shots -- my-label            # the whole demo path
npm run shots -- my-label /team/     # one page
npm run shots -- my-label /lessons/beginner/01-finger-module/ --role teacher   # as a teacher sees it
```

They land in `screenshots/my-label/`, which git ignores.

## Editing the homepage

Edit `index.html` directly. The build copies it to the root of the site unchanged.

- Link to other pages and files with relative paths: `lessons/`, `team/`,
  `fonts/inter-latin-opsz-normal.woff2`. They then work on the live site and locally.
- The hand model and the animation code are inside the file. `npm run build` stops if one of
  its scripts no longer parses.
- The hand's model and its joint tables sit between two `HAND-DATA` comments. They come from
  the CAD: do not edit them, run `scripts/hand_motion.py` (`docs/README.md`, "The hand on
  the homepage"). The scroll scenes, their timing, the camera and the colours are ordinary
  code around that block and can be edited as before.

## Adding or changing a lesson

1. Copy an existing folder under `src/content/lessons/beginner/`, for example
   `05-your-lesson/`, and edit the frontmatter in `index.mdx`.
2. Add `cad.mdx`, `hardware.mdx` and `software.mdx` next to it when they are ready. A lesson
   without them shows as "coming soon".

## Publishing

Pushing to `main` runs `.github/workflows/deploy.yml`. It builds the site and publishes it to
GitHub Pages. Each run also keeps a downloadable copy of the built site, `helpinghand-site`,
for 14 days.

## Branches

| Branch | What |
|---|---|
| `main` | The live site. |
| `version-1` | Billy's learning app with real login and a database. It needs a server, so it is not what is published. It holds the full Lesson 1: steps, 3D models for each step, wiring, and the Arduino sketch. |
| `a/project-setup`, `a/db-schema`, `a/auth-and-lessons`, `a/wire-frontend` | Earlier stages of `version-1`. |
| `nov15-hand-model` | An earlier version of the homepage hand. `main` has moved past it. |

Two things that used to be on `main` left it when this site was merged on 2026-11-21 and
remain in the history (last present at commit `5fb3427`): `app/`, an early draft of the
learning app, and `version-1/`, an earlier dark homepage.
