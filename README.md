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

## What is still open

As of 2026-11-30. The full list, with who owes what, is in `docs/README.md` under "To do".

- **Lesson 1** is a draft, and every page of it says "Demo · subject to change". Its hardware
  and software parts teach one DC motor on the motor shield. The program it gives
  (`public/downloads/lesson-1-finger.ino`) has not been tried on a finger yet, and there is no
  wiring picture. Lessons 2 to 4 have no final titles or summaries.
- **The 3D hand** on Home and The Kit is the team's current CAD, Final v3 of 22 Nov 2026.
  That design has not been printed. The circuit diagram on The Kit is redrawn from the team's
  final prototype poster.
- **The Problem:** VEX's three prices in the comparison came from search results, and the
  page says so.
- **The Simulator** is a first version: seven guided steps for Lesson 1.
- **Team** shows initials until photos and bios arrive, and the logo on every page is traced
  by hand from the team poster until the real file arrives.
- **Phones:** the layout was checked at phone width in headless Chrome only.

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
| `scripts/` | `check-homepage.mjs` checks the homepage's scripts before a build. `screenshots.mjs` takes review screenshots. `model-stills.mjs` renders the two stills in `public/images/` from the 3D models. `hand_motion.py` exports the homepage's moving hand from the CAD: its parts and how each one moves. `finger_outline.py` traces the small finger under the homepage story's words from that hand (run it after `hand_motion.py`). `step_to_glb.py` exports the still hand and finger models on The Kit page from the CAD. `finger_steps.py` cuts Lesson 1's five step models from that same finger. `stl_to_glb.py` made the step models the lesson had before, from the `version-1` branch, and is kept as the way back. `homepage-still.mjs` draws the picture that stands in for the homepage hand until its script has started, and writes it into `index.html`. `lesson-1-stills.mjs` renders the flat stills of Lesson 1's five step models. `share-card.html` is the source of the picture a shared link shows (`public/images/share.png`). |
| `docs/` | `README.md` is the design reference and the to-do list: every open item with who owes it, how the homepage's hand is exported from the CAD, the Simulator's files, and the theme (colours, type, building blocks, the wording from the team poster). `cost-table-2026-11-24.png` is the team's cost table, the source of the costs in `src/data/compare.ts`. |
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
| `LZ-C5.2` | Where this site is worked on. It goes into `main` by pull request. |
| `version-1` | Billy's learning app with real login and a database. It needs a server, so it is not what is published. It holds the full Lesson 1: steps, 3D models for each step, wiring, and the Arduino sketch. |
| `a/project-setup`, `a/db-schema`, `a/auth-and-lessons`, `a/wire-frontend` | Earlier stages of `version-1`: pull requests 1 to 4, still open. |
| `feature/interactive-finger-module` | Clarence's finger simulator, built on the earlier site. Not in `main`. |
| `nov15-hand-model` | An earlier version of the homepage hand. `main` has moved past it. |

Two things that used to be on `main` left it when this site was merged on 2026-11-21 and
remain in the history (last present at commit `5fb3427`): `app/`, an early draft of the
learning app, and `version-1/`, an earlier dark homepage.
