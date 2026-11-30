# HelpingHand site: plan, design and to do

One file for the whole site: where it stands, what is left to do, what changed in the design,
the theme, and the plan with its prompts. Agreed 2026-11-17 between Lingbo and Claude. On
2026-11-18 the build plan and the theme, until then two files, were combined here, `main` was
pulled, the look was brought closer to the poster, and the work was first pushed to GitHub,
as branch `LZ-C5.2`.

| Date | What |
|---|---|
| Sun 2026-11-22 | Lingbo uploads the new motor housings. This was to be the site freeze; the plan Lingbo agreed on 2026-11-21 runs past it (the new hand, the simulator), so the freeze no longer holds. That is Claude's reading: Lingbo did not mention the freeze. |
| Wed 2026-11-25 | Last day for a teammate's file. |
| Tue 2026-12-01 | Presentation to faculty judges. The site runs locally on Lingbo's Mac, in Chrome. |

| Section | What it holds |
|---|---|
| [Where things stand](#where-things-stand) | What is on GitHub, and what is on the build machine, page by page. |
| [To do](#to-do) | Every open item, with who owes it. |
| [Design changes](#design-changes) | A dated log of what changed, and the choices made without asking. |
| [The hand on the homepage](#the-hand-on-the-homepage) | Where its shape and its motion come from, and how to rebuild it when the CAD changes. |
| [Simulator](#simulator) | The seven guided steps: their files, and how to add a step. |
| [Theme](#theme) | Colours, type, building blocks, motion, and the wording from the team poster. |
| [The plan](#the-plan) | What the site has to do, the decisions, the rules, and the prompts still in use. |
| [Prompts already run](#prompts-already-run) | Prompts 1 to 7, kept for the record. |

## Where things stand

**2026-11-30, 04:45: the design pass is committed and pushed to `LZ-C5.2`.** Lingbo said
"push everything". It is the two commits after `57b7681`: the one-line fix to the
simulator's Play ("Keep the simulator's Play running…"), and the pass itself ("Give grey,
lime and buttons one rule each…"), 31 changed files and one new one
(`src/components/ClosingBand.astro`). What it is, and what waits for Lingbo, is the first
entry under [Design changes](#design-changes). Nothing was merged: `main` and the live site
are at `56fc3f7`, four commits behind the branch.

**2026-11-30, morning: one more commit, pushed to `LZ-C5.2`.** The Kit's "What exists
today" now says the team has a physical prototype ("Say on The Kit that there is a physical
prototype", `src/pages/kit.astro` and this file). Lingbo said "push to the branch" after the
report on it. It is the first entry under [Design changes](#design-changes). Not merged:
`main` and the live site are at `56fc3f7`, five commits behind the branch.

**2026-11-30, 09:00: the branch was merged into `main` a fifth time, as pull request 10.**
Lingbo said "push and merge with main" after the report on the Team page. The merge carries
six commits, everything on `LZ-C5.2` since pull request 9: how the Simulator moves
(`3dd1c7d`), the site review's fixes with the simulator's navy stage (`57b7681`), the fix to
the simulator's Play (`64eb05d`), the design pass (`7111131`), The Kit's "A physical
prototype." (`63d41ab`), and the Team page without the line on what each person made ("Take
what each person made off the Team page", committed for this merge). `main` had not changed
since pull request 9, so nothing of a teammate's was overwritten. Before the merge the site
was built in a private copy (18 pages, `astro check` with no errors) and every page of the
demo path was opened at 1440 and 390 px wide: no script error, and nothing loaded from
another site. What the "Deploy site" run and the live site showed is in that pull request's
conversation, <https://github.com/khan-builds/HandiWorks-Co.-Website/pull/10>. The two lines
above this one, and entries further down that say a commit "is not merged", were written
before this merge and are true of their own hour only.

Checked against GitHub on 2026-11-24 at 11:35 Pacific.

**The new site was merged into `main` on 2026-11-21, as pull request 6.** Lingbo asked for
the merge that day. The first run of the new publishing step and a look at the live site
came straight after it; what they showed is written in that pull request's conversation,
<https://github.com/khan-builds/HandiWorks-Co.-Website/pull/6>.

**It was merged again on 2026-11-29, as pull request 7.** Lingbo asked that night for the
branch to be committed, pushed and merged. The merge carries eighteen commits, the
seventeenth to the thirty-fourth: everything under
[On the build machine](#on-the-build-machine) up to and including VEX's figures on The
Problem. `main` had not changed since pull request 6, so nothing of a teammate's was
overwritten. What the "Deploy site" run and the live site showed is in that pull request's
conversation, <https://github.com/khan-builds/HandiWorks-Co.-Website/pull/7>. Paragraphs
further down that say a commit "is not in `main`" were written before this merge and are
true of their own day only.

**The branch was merged into `main` once more that night, as pull request 8.** Lingbo said
"push and merge it all with main" and, asked whether that took in another session's new
simulator step, which they had not yet seen, chose to leave it out. Pull request 8 carries
two commits, the thirty-fifth and the thirty-sixth: the small finger under the homepage's
words traced from the CAD, and the "Student dashboard" renamed "Dashboard".

**And a fourth time, late that night, as pull request 9.** Lingbo said "push and merge with
main" after the report on the small finger under the homepage's words. Pull request 9
carries two commits, the thirty-seventh and the thirty-eighth: the simulator's seventh step,
"A parallelogram lift", which pull request 8 had left out and which Lingbo had since been
shown and had pushed to the branch, and that small finger, now built as the story goes and
curled at the end. What the "Deploy site" run and the live site showed is in that pull
request's conversation, <https://github.com/khan-builds/HandiWorks-Co.-Website/pull/9>.
Work done after the thirty-eighth commit is not in `main`: another session's change to how
the Simulator moves was in the working folder that night, not committed, and was left out.
It is the thirty-ninth commit since, on `LZ-C5.2` only.

### On GitHub

Until the merge `main` was at `5fb3427`, "Finish removing the interactive finger module
page", pushed by Clarence on 2026-11-18 at 09:36. The live site is
<https://khan-builds.github.io/HandiWorks-Co.-Website/>.

Two teammates changed `main` that morning:

- **Golam** pushed three commits to the hand on the homepage. Together they change three
  lines of the hand's script: the fingers and the thumb now curl the other way, toward the
  palm, and the message shown when the 3D hand cannot start is plainer. **These are in this
  branch.**
- **Clarence** merged pull request 5 at 09:15: a finger simulator for Lesson 1 that runs with
  no kit, a static page at `lessons/finger-module/` with one script and one stylesheet. By
  09:36 he had taken it out again in two commits. `main` then held the same files as
  `7b2cf6d`, the commit this branch is built on, so **nothing on `main` was missing from this
  branch**. The simulator is still on his branch `feature/interactive-finger-module`. It is
  in [To do](#to-do).

No one pushed to `main` between then and the merge. It was fetched again just before.

What the live site was until the merge:

- One page: Golam's homepage, a dark stage with the scroll-driven hand. An older preview
  sits at `/version-1/`.
- "Lessons", "Start learning" and "Enter learning lab" jump to the note "Homepage preview.
  Login and lessons require server hosting."
- There was no Problem, Kit, Lessons list, Sign in, Roadmap or Team page.

Other branches on GitHub:

| Branch | Last change | What it is | What happens to it |
|---|---|---|---|
| `version-1` | Billy, 2026-11-06 | His Lesson 1 and its five step models. | Keep it. `scripts/stl_to_glb.py` reads his step models from it; the site showed those until 2026-11-23, and that script is the way back to them. |
| `nov15-hand-model` | Golam, 2026-11-15 | An earlier take on the Nov 15 homepage update, made a few minutes before the one on `main`. Not merged. | Golam's call. It is in [To do](#to-do). |
| `LZ-C5.2` | Lingbo, 2026-11-24 | This branch: the whole new site. | Merged into `main` on 2026-11-21. Work goes on here, and goes into `main` again when Lingbo asks. |
| `feature/interactive-finger-module` | Clarence, 2026-11-18 | The finger simulator. Merged into `main` as pull request 5, then removed from `main` 20 minutes later. | It is on neither `main` nor this branch. It is in [To do](#to-do). |
| `a/project-setup`, `a/db-schema`, `a/auth-and-lessons`, `a/wire-frontend` | Billy, 2026-10-28 | A server app with real login, as pull requests 1 to 4. All four are still open. | Set aside by the static-mock decision. Billy's call. It is in [To do](#to-do). |

### On the build machine

Branch `LZ-C5.2`, in `~/workspace/SLDP Website`. It was called `site-buildout` until Lingbo
named it on 2026-11-18, when it was first committed and pushed. It sits on `7b2cf6d`, Golam's
last commit of that morning, with his changes to the hand merged into the rebuilt homepage.
Before the merge `main` was four commits further on, but those four add the simulator and
take it out again, so no file differed. Twenty commits are pushed and two more are made: the rebuild, the hand from the CAD, the emails
on the Team page, the scroll story, everyone's address under Contact, all four addresses
under "Talk to us", the homepage's new first and last scenes, "Request a kit" to all four
people, the homepage story with the flat hand, the receding palm and the littered parts,
and that story without the turn round the hand, with all four modules sliding out, the
played coming apart, and the litter kept clear of the page's content, and last the fingers
taken apart and one rebuilt, a colour for each link in the trace, tumbling pieces, and parts
down the whole page. The twelfth changes this file only: it names the new offline copy. The
thirteenth is the hand in the poster's colours and a tenth larger, the redrawn second scene,
fingers that drop into the palm, and the parts gathering into the mark. The fourteenth is a
colour for each finger, and the four fingers closing into one before the view turns. The
fifteenth colours every finger the same way, with a colour for each joint. The sixteenth
empties the Roadmap page and lists, in the root `README.md`, the pages that still need
review. The seventeenth adds "Test your code" and the Simulator to the student dashboard,
installs the type check and deletes Billy's unused video. The eighteenth gives the hand one
palette, on the homepage, in "Test your code" and in the simulator, and links the simulator
from Lesson 1's row on the student dashboard. The nineteenth is the hand exported from the
CAD's Final v3, wherever the hand moves, and the four fingers hopping into one. The twentieth
puts Final v3 on The Kit and in Lesson 1's step models, and turns The Problem's figures from
computer science to robotics and engineering. The twenty-first rebuilds The Problem round a
comparison of kits and puts the final poster's cost table, circuit and next steps on The Kit
and the Roadmap. The twenty-second is the first-time-customer pass: the price on Home, the
For teachers page, "Classroom demo", "Skip animation" and Lesson 1 on a DC motor. Prompts 1 to 9
were run on 2026-11-17, and the look was brought closer to the poster on 2026-11-18 (see
[Design changes](#design-changes)).

**Since 2026-11-25 both are pushed**, when Lingbo said "push the two commits": GitHub's
`LZ-C5.2` then ended at the twenty-second, `a420005`. Neither is in `main`. **The design
overhaul of 2026-11-25 is the twenty-third commit, made that afternoon** (`b4ff63f`):
"Shorten every page and give the site one type scale, one layout and one heading per
section". Lingbo said "commit the changes" after the name was offered. It was pushed later
that afternoon, together with the twenty-fourth (next paragraph). The name is Claude's. It is
the first entry under [Design changes](#design-changes), and it changed `index.html`, every
page under `src/pages/`, most of `src/components/`,
`src/styles/global.css`, `src/scripts/problem/motion.ts`, `astro.config.mjs`,
`scripts/screenshots.mjs`, both READMEs, and added `public/images/` and
`scripts/model-stills.mjs`.

**The twenty-fourth commit, made and pushed on 2026-11-25, is the fixes from a judge's and a
teacher's read of the site**: "Lead The Problem with hands-on figures, round the price, and
add a change step to Lesson 1". Lingbo asked for the read, chose what to build, and then
said "push and commit all changes you see queued up". The name is Claude's, offered a
message earlier. The push carried the twenty-third commit with it, so GitHub's `LZ-C5.2`
ended at the twenty-fourth until 2026-11-29. Neither is in `main`, so the live site has neither. It is
the first entry under [Design changes](#design-changes). It changed `index.html`, `Nav`,
`Footer` and `StatusLine` in `src/components/`, the pages The Problem, The Kit, For
teachers, Team, Lessons, sign-in, the teacher dashboard and the style guide,
`src/data/evidence.ts`, `compare.ts` and `mock.ts`, `src/lib/lessons.ts`,
`src/scripts/sim/sim.ts`, Lesson 1's overview and CAD part, Lesson 2's page, and this file.

**Three commits were made and pushed on 2026-11-29: the two changes of that day, one
each, and their write-up.** Lingbo asked two sessions for one change each that afternoon,
in the same working folder, and then told both "push to branch". One session made all
three. The two changes are separate commits so that either can be undone alone. The names
are Claude's. GitHub's `LZ-C5.2` ended at the third until the twenty-eighth and
twenty-ninth commits that evening, `main` has none of them, and so the live site has none of them.

**The twenty-fifth commit (`a3ecbb3`) is the Simulator and For teachers inside Lessons**:
"Move the Simulator and For teachers into Lessons and make the Lessons page a contents
page". What changed is the entry of that date about Lessons under
[Design changes](#design-changes). It moved `src/pages/teachers.astro` and
`src/pages/dashboard/student/simulator.astro` into `src/pages/lessons/`, rebuilt
`src/pages/lessons/[track]/index.astro`, and changed `index.html`, `Nav`, `Footer` and
`Arrow` in `src/components/`, `src/styles/global.css`, `src/lib/lessons.ts` and `url.ts`,
`src/data/ratings.ts`, `scripts/screenshots.mjs`, Lesson 1's CAD part, the two lesson
templates beside the Lessons page, The Problem, The Kit, sign-in, the student dashboard and
the 404 page. Its `index.html` is the homepage as it stood before the hand changed: the
four-link nav, the new links and the footer, and nothing else. That file was put together
again from the commit before and this change's own edits, and is byte for byte the homepage
in the offline copy made at 16:22. Built on its own, this commit is that offline copy's
site, file for file.

**The twenty-sixth commit (`8a8361f`) is the homepage's hand in the middle of the whole
screen**: "Put the homepage's hand in the middle of the stage, with the words as its
caption". Lingbo asked for it the same afternoon ("larger and a more central focus rather
than only taking up half of the screen"). It is the first entry under
[Design changes](#design-changes), above the one for Lessons. It changes `index.html` and
nothing else: the scroll story's styles, the first caption's markup, and the hand script's
sizing. `git revert 8a8361f` takes the hand back to where it was and leaves Lessons alone.

**The twenty-seventh commit (`01f616a`) changes this file and the root `README.md` only**:
the write-up of both changes, which the two sessions wrote into the same two files. The
site was built before it: 19 pages, and its 46 files were the same, file for file, as the
ones in the offline copy of 17:08 that day.

**The twenty-eighth commit, made and pushed that evening, is a third change of
2026-11-29**: "Put the homepage's words back on the left and draw the hand as large as fits
beside them". Lingbo found the words too small and oddly placed under the hand in the
twenty-sixth commit, chose to have them back on the left as before, with the hand as large
as fits beside them, and then said "push". The name is Claude's. It is the entry "2026-11-29, evening"
under [Design changes](#design-changes). It changes `index.html` (the scroll story's
styles and the hand script; against the twenty-fifth commit it is 93 lines added and 29
removed), this file and the root `README.md`. It is not in `main`. The site was built
before it: 19 pages, every link between them followed, and its 46 files were the same, file
for file, as the ones in the offline copy of 17:57 that day.

**The twenty-ninth commit, made and pushed late that evening, is a fourth change of
2026-11-29**: "Keep the homepage's hand inside the page's column so the two sides match".
Lingbo said the white space on the two sides of the homepage was not symmetrical, chose to
keep the hand inside the page's column, and then said "push". The name is the one the
session that built it offered. It is the first entry under
[Design changes](#design-changes). It changes `index.html` (14 lines of the hand script
added and 10 removed: the room's right edge, and the table `STAGE_BOX`), this file and the
root `README.md`. It is not in `main`. The site was built before it: 19 pages, every link
between them followed, and its 46 files were the same, file for file, as the ones in the
offline copy of 19:15 that day.

**The thirtieth commit (`8651ef7`), made and pushed that night, is a fifth change of
2026-11-29**: "Make the homepage's words a compact column with one-line headings, so the
hand is drawn larger". Lingbo asked for one-line, more compact words and a slightly larger
hand at the same overall width, chose "Headings only" from three drawings, and said "push"
while the story was still being filmed for the check. So it went up checked at 45 steps of
one window size, and its message says so. It changes `index.html` and nothing else: one
block of styles. The name is Claude's. It is the first entry under
[Design changes](#design-changes).

**The thirty-first commit changes this file and the root `README.md` only**: the write-up
of the thirtieth, made once the check had finished (85 steps at three window sizes; what it
found is in the entry). GitHub's `LZ-C5.2` ended at it until the thirty-second, and neither is in `main`. The site
was built before the thirtieth: 19 pages, every link between them followed, and its 46
files are the ones in the offline copy named below.

**The thirty-second commit, made and pushed later that night, is a sixth change of
2026-11-29**: "Take Test your code and its Arduino sketch off the site". Lingbo asked a
third session for the removal ("remove all mentions of the dashboard for the arduino
interface thing and the arduino code"), and then said "push these changes". The name is
Claude's. GitHub's `LZ-C5.2` ends at it, and it is not in `main`. It deletes
`src/pages/dashboard/student/test-your-code.astro`, the four files of `src/scripts/bench/`
and `public/downloads/helpinghand_bench.ino`, and changes
`src/pages/dashboard/student.astro`, `scripts/screenshots.mjs`, this file and the root
`README.md`. It is the entry "2026-11-29, later that night" under
[Design changes](#design-changes). Built with it, the site is 18 pages and 41 files; that
build was `dist/`, the offline copy before the one named below, and
`screenshots/rehearsal/` until the homepage's pictures were taken again.

**The thirty-third commit, made and pushed last that night, is a seventh change of
2026-11-29**: "Draw the story's progress as a small finger under the words, and make Skip
animation a bare arrow". Lingbo asked for "Skip animation" as a bare arrow and for the
progress dashes to be finger-themed and closer to the text, and then said "push". The
name is Claude's. It is the first entry under [Design changes](#design-changes). It
changes `index.html` (the rules, markup and script lines of the row under the story's
words: 54 lines added, 24 removed) and this file. GitHub's `LZ-C5.2` ends at it, and it is
not in `main`. `dist/`, the offline copy named below and the 23 `home-*` pictures in
`screenshots/rehearsal/` were built from the same `index.html` before the commit.

**The thirty-fourth commit, made and pushed after that on 2026-11-29, is VEX's figures on
The Problem**: "Give VEX's price, ages and cost to go further in The Problem's comparison".
Lingbo asked for the three "To be confirmed" cells to be researched, then said "implement
this into the website", and then, of a list of four next steps, "do the steps 1-4": commit
and push this change, merge the branch into `main`, delete the old offline zips and keep
one, and check the newest offline copy in full. The name is Claude's. It changes
`src/data/compare.ts` and `src/pages/problem.astro`, this file and the root `README.md`,
and nothing else: another session's change to `index.html` was in the working folder at the
time and was left out. The prices are from search results and the page says that: see
[Design changes](#design-changes). GitHub's `LZ-C5.2` ends at it, and it is the last commit
in `main` after pull request 7.

**The thirty-fifth commit, made and pushed after the merge, is one more change of
2026-11-29**: "Trace the small finger under the homepage's words from the CAD". Lingbo
asked for the small finger under the homepage story's words to look like the outline of
the CAD's finger, and then said "push it". The name is Claude's. It is the entry "after
the merge: the small finger" under [Design changes](#design-changes). It changes
`index.html` (the drawing, two style rules and two comments), adds
`scripts/finger_outline.py`, which makes the drawing, and changes this file and the root
`README.md`. It went into `main` with pull request 8. Another session's
change to the simulator was in the working folder at the time and was left out, one word
of `index.html` included. `dist/` in the working folder at 20:38, the 23 `home-*` pictures
taken at 20:39 and the offline copy `cad-finger.zip` were built from it before the
commit. That copy was deleted at 21:22, when `lift-step.zip` took its place: see the
offline copies further down.

**The thirty-sixth commit, made, pushed and merged after that, is the "Student dashboard"
renamed "Dashboard"**: "Call the student dashboard just Dashboard". Lingbo asked for the
rename and then said "push and merge it all with main". The name is Claude's. It is the
entry "after that" under [Design changes](#design-changes): one line each in
`src/components/Nav.astro`, `index.html`, `src/pages/dashboard/student.astro` and
`src/pages/signin.astro`, and this file. GitHub's `LZ-C5.2` ended at it until the
thirty-seventh, and it is the last commit in `main` after pull request 8. Another session's simulator step was in the working
folder and was left out, because Lingbo had not seen it: the committed homepage says "Six
short steps" and the committed dashboard page "Six steps", where the working folder's
files said "Seven". It was built and checked in a private copy of the folder; `dist/` and
the pictures in the working folder at the time held the simulator step as well.

**The thirty-seventh commit, made and pushed after pull request 8, is the simulator's
seventh step**: "Add a parallelogram lift to the simulator, so the four-bar and the six-bar
show their use". Lingbo asked for a step after the four-bar and the six-bar that shows their
use. Pull request 8 left it out because Lingbo had not yet seen it; given the report and the
pictures, Lingbo said "push to the branch". The name is Claude's, offered in that report. It
is the entry "the same evening: the simulator's new step 5" under
[Design changes](#design-changes). It changes `src/scripts/sim/steps.ts` (the step, and one
paragraph of the step after it), `src/scripts/sim/sim.ts`, `src/pages/lessons/simulator.astro`,
the word "six" in `src/pages/lessons/[track]/index.astro`, `src/pages/lessons/teachers.astro`,
`src/pages/dashboard/student.astro` and `index.html`, and this file and the root `README.md`.
GitHub's `LZ-C5.2` ended at it until the thirty-eighth, and it went into `main` with pull
request 9. `dist/` as built at 21:15, the pictures in
`screenshots/rehearsal/` and `screenshots/sim-lift/`, and the offline copy `lift-step.zip`
were made from it before the commit, and are that commit's site. That copy was deleted at
22:13, when `fluid-simulator.zip` was written: `finger-curl.zip` holds all it held.

**The thirty-eighth commit, made, pushed and merged late that night, is the small finger
under the homepage's words**: "Build the small finger under the homepage's words as the
story goes, and curl it at the end". Lingbo asked for the finger's unlit parts not to be
drawn and for the finger to curl down at the end, and, given the report and the pictures,
said "push and merge with main". The name is Claude's, offered in that report. It is the
entry "late that night" under [Design changes](#design-changes). It changes `index.html`
(the drawing, two style rules, two comments and a short block of the hand script),
`scripts/finger_outline.py`, which makes the drawing, and this file. GitHub's `LZ-C5.2`
ended at it until the thirty-ninth, and it is the last commit in `main` after pull request 9. Another session's
change to the Simulator (five files under `src/`) was in the working folder at the time and
was left out. The 23 `home-*` pictures in `screenshots/rehearsal/` (21:39), the pictures in
`screenshots/progress-finger/` and the offline copy `finger-curl.zip` were made from it
before the commit; a build of the commit itself, in a clean copy, matched that zip's 41
site files byte for byte.

**The thirty-ninth commit, made and pushed after pull request 9, is how the Simulator
moves**: "Make the simulator move fluidly: glide, coast, eased Play, and choices that turn
into each other". Lingbo said the simulator was "still overall clunky" and asked for its
animations and its use to be "more fluid", and, given the report and the two clips, said
"push to the branch". The name is Claude's, offered in that report. It is the entry "later
still: the Simulator moves fluidly" under [Design changes](#design-changes). Five files
changed under `src/`: `src/scripts/sim/sim.ts`, `steps.ts` and `finger.ts`,
`src/scripts/hand/view.ts` and `src/pages/lessons/simulator.astro`, and this file. GitHub's
`LZ-C5.2` ends at it, and it is not in `main`: the live site's simulator still moves as it
did, until Lingbo asks for another merge. `dist/` as built at 22:05, `lessons_simulator-*`
in `screenshots/rehearsal/`, the clips in `screenshots/sim-fluid/` and the offline copy
`fluid-simulator.zip` were made from it before the commit, and are that commit's site.

What follows was written on 2026-11-24, before that push. The twenty-first is
"Compare the kits on The Problem, and put the final poster's cost, circuit and next steps on
the site". Lingbo said on 2026-11-24 "do all three stages and commit to the branch named
LZ-C5.2", and has not asked for the push. The name is Claude's. It holds two sessions' work:
The Problem's rebuild, and the circuit diagram and the next steps that another session drew
from the final poster the same afternoon. Until they are pushed, GitHub's `LZ-C5.2` ends at
the twentieth commit, "Show Final v3 on The Kit and in Lesson 1, and make The Problem's
figures about robotics", pushed that morning at about 11:40.

**The twenty-second commit, "Make the site friendlier to a first-time visitor", is the
first-time-customer pass of 2026-11-24.** Lingbo asked a session to go through the site "as
though you were first being introduced" to it, then to make the changes it listed. At about
14:40 the same day Lingbo told another session "commit from here to my branch", and that
session committed the working folder as it stood: it built the site first, ran the type check
(no errors in `src/`), and changed only this section and the offline-copy paragraph below.
The name is Claude's. What the changes are is the first entry under
[Design changes](#design-changes). Files: `index.html`,
`src/pages/teachers.astro` (new), `src/data/kit.ts` (new), `src/pages/kit.astro`,
`src/pages/lessons/[track]/` (all three), `src/pages/signin.astro`, `src/pages/team.astro`,
`src/pages/problem.astro`, `src/pages/404.astro`, `src/pages/dashboard/student.astro`,
`src/components/` (`Nav`, `Footer`, `StatusLine`, `TeacherNotes`; `LessonCard` deleted),
`src/lib/` (`url.ts`, `lessons.ts`), `src/data/` (`compare.ts`, `evidence.ts`), Lesson 1's
four files and Lessons 2 to 4's first lines under `src/content/lessons/beginner/`,
`public/downloads/lesson-1-finger.ino`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`,
`src/content.config.ts`, `scripts/screenshots.mjs`, the root `README.md`, and this file.

**Until 2026-11-29 `main` was the merge of 2026-11-21** (the merge of 2026-11-29 is at the
top of this section). Until then nothing since the sixteenth commit was merged,
so the live site had none of the Simulator, the link in Lesson 1's row,
the hand's new colours, the Final v3 hand on any page, the new four-into-one move, The
Problem's robotics figures or its comparison, the cost table or the circuit diagram.

What the twenty-first commit holds: The Problem (`src/pages/problem.astro`,
`src/data/compare.ts`, `src/data/ratings.ts`, `src/data/evidence.ts`,
`src/scripts/problem/`), Anime.js as a dependency (`package.json`, `package-lock.json`), The
Kit's cost section and two box rows, the circuit diagram
(`src/components/CircuitDiagram.astro`, `src/pages/kit.astro`), the Roadmap's four next
steps (`src/pages/roadmap.astro`), the cost table's picture
(`docs/cost-table-2026-11-24.png`), `.gitignore`, the root `README.md`, and this file. See
[Design changes](#design-changes), the two entries of 2026-11-24.

What the twentieth commit holds: The Kit's two models and its numbers from Final v3
(`public/models/`, `src/pages/kit.astro`, `scripts/step_to_glb.py`), Lesson 1's five step
models cut from the same finger and the two facts in the lesson that changed with them
(`public/models/lesson-1/`, `scripts/finger_steps.py`, `src/content/lessons/`), the Arduino
sketch's "close" positions, The Problem's figures (`src/data/evidence.ts`,
`src/pages/problem.astro`, `src/pages/styleguide.astro`), the root `README.md`, and this
file. See [Design changes](#design-changes), the entry of 2026-11-24 and the first entry of
2026-11-23.

What the nineteenth commit holds: the hand exported from the CAD's Final v3 (`index.html`,
`scripts/hand_motion.py`), the new way four fingers become one (`index.html`), a wider frame
for the simulator's 3D finger and a fix to how the two dashboard pages' 3D view works out
which part is in front (`src/scripts/sim/`, `src/scripts/hand/view.ts`), the CAD folder's new
name, `~/workspace/SLDP CAD`, in the two export scripts, and this file. See
[Design changes](#design-changes), the entry of 2026-11-23.

The rows below say what each page holds. How each is laid out, and what was cut from it, is
the overhaul of 2026-11-25 under [Design changes](#design-changes): Home ends in three
sections, The Problem's comparison is four columns, The Kit is five sections, and the
Roadmap is a section of Team.

| Page | State | Still open |
|---|---|---|
| Home | Golam's four captions, in the poster theme, with the shared nav and footer. Since 2026-11-23 the hand is Final v3 from the CAD, the hand built round Lingbo's final motor housings (from 2026-11-18 until then it was hand v11), and every joint moves by the CAD's own numbers; beside "The kit" one finger module curls and opens, drawn from the same data. The scroll story does what each caption says: the hand starts closed and flat and opens with its fingers toward the visitor; the four finger modules come out, loosen into their parts and close into one, which is rebuilt link by link; its motion is traced from the carriage to the fingertip, each link in its own colour; and at the end the fingers drop back into the palm, the whole hand comes apart, and the parts gather into the HandiWorks mark. The same parts lie in pale sky behind the rest of the page. See [The hand on the homepage](#the-hand-on-the-homepage). Every button leads to a real page. | Lingbo has not yet seen the new hand in the story, or the new way four fingers become one (both 2026-11-23). |
| The Problem | Rebuilt on 2026-11-24 round a comparison: two lead numbers and three lead figures on who has robotics; the LEGO question, a moving drawing, VEX's 215-page manual and what researchers say; a table of five widely used options and HelpingHand, with a "How we compare" window holding 49 mechanics concepts and every rating; Lingbo's words on what HelpingHand changes. The other 18 figures and the 36 sources fold away. Motion is Anime.js, on this page only. | VEX's three prices came from search results on 2026-11-29, not from VEX's own pages, and the page says so. The EG price list's own address is missing. Nobody on the team has read the ratings. On mechanics VEX and FIRST rate far above HelpingHand, and the page says so. |
| The Kit | Since 2026-11-23, the hand and one finger of Final v3 from the CAD, in the homepage's colours, with Final v3's numbers beside them. Since 2026-11-24 the circuit from the final prototype poster, redrawn as a diagram; the earlier poster's two-motor testing table is gone. | Final v3 is not printed. The final carriage and lead screw were not uploaded, so the CAD assumes them and the page says only "a lead screw". "What is in the box" is a draft. The circuit is redrawn from the poster picture: Clarence's own file would replace it, and nobody on the team has checked the redrawing. |
| Lessons | Since 2026-11-29 the front page of a section that also holds the Simulator (`/lessons/simulator/`) and For teachers (`/lessons/teachers/`): a contents list under the title, all four lessons in one numbered list (Lesson 1 live, Lessons 2 to 4 "Coming soon"), then a section for the Simulator and one for For teachers. The Intermediate track is one sentence. | Titles for lessons 3 and 4. |
| Lesson 1 | Billy's lesson from `version-1`: five CAD steps, wiring, the sketch and its download, questions, teacher notes. Every page says "Draft · under team review". Since 2026-11-23 the five step models are the Final v3 finger, cut at five stages, and the lesson gives the finger's length as 291 mm. | Incomplete, in Lingbo's words on 2026-11-21. Its words are Billy's, written for an older finger, and still teach a servo. Billy has not seen the new step models. Team review (prompt 11). Wiring diagram is a labelled placeholder. No slides link. |
| Sign in, dashboards | Two roles, a made-up class of 20, "Demo data" on both dashboards, Assign visibly switched off. The student dashboard's "Practice" section opens the Simulator: seven guided steps for Lesson 1, from a see-saw to the finger of the hand (six in `main`: step 5, "A parallelogram lift", was added on 2026-11-29 in the thirty-seventh commit, which is on `LZ-C5.2` only); since 2026-11-29 that page is in Lessons and opens for anyone. See [Simulator](#simulator). | The simulator has not been used by hand in a real browser. Lingbo has not said anything about its wording or its questions. The new step 5 was pushed on Lingbo's word, with no comment on it yet. |
| Roadmap | Since 2026-11-25 a section of the Team page, "Roadmap" (`/team/#next`); `/roadmap/` sends the reader there. It holds the four next steps from the final prototype poster, in the poster's words, as numbered points (on a page of their own from 2026-11-24). From 2026-11-21 until then the page was empty on purpose. | A fuller roadmap. Lingbo writes it later. Lingbo has not said the poster's four steps should stand here: see [Design changes](#design-changes). |
| Team | Names and roles from the poster, each person's email, initials for photos, the one line about NYU Tandon, and since 2026-11-25 the roadmap. | Bios and photos. |
| Every page | The HandiWorks mark in the nav, the footer and the browser tab, traced from the poster. Under Contact in the footer, all four people's addresses. | The real logo file. |

`npm run build` passed on 2026-11-18: the homepage and 23 pages built by Astro, one of them
a redirect and one a 404 page.

Checked on 2026-11-18, after the poster pass, on the built site in headless Chrome: every
link and file the pages ask for exists; nothing is loaded from another site; no page scrolls
sideways at 360, 390, 768, 960, 1000, 1024, 1100 or 1280 px wide, signed out or in either
role; no script errors on any page. What was not checked is in [To do](#not-checked-yet).
The homepage was built and checked again that evening, after its scroll story changed; the
other pages were not touched.

Screenshots, in `screenshots/` on the build machine (the folder is not in git):

| Folder | What |
|---|---|
| `rehearsal/` | Every page of the demo path at 1440 and 390 px wide: 14 pages since "Test your code" was removed. Taken on 2026-11-29 between 20:04 and 20:07 from the working folder as it stood just before the thirty-second commit, which holds the same site. The Simulator and For teachers are `lessons_simulator-*` and `lessons_teachers-*`; the homepage is the 23 `home-*` pictures, with the words a compact column and the one-line headings of the thirtieth commit. The removed page's two pictures were deleted. The style guide's four pictures in the folder are from 2026-11-25. 58 images. The 23 `home-*` pictures were taken again at 20:22, after the story's progress became a small finger under the words and "Skip animation" an arrow (the seventh change of that day, the thirty-third commit). The three `problem-*` pictures were taken again at 20:31 with VEX's figures in the comparison, a change not committed when they were taken. The 23 `home-*` pictures were taken once more at 20:39, with the small finger under the words traced from the CAD (the thirty-fifth commit, made after the merge that day). **The whole folder was taken again on 2026-11-29 between 21:15 and 21:18**, all 14 pages, from `dist/` as built at 21:15: the thirty-sixth commit (the site in `main` after pull request 8) plus the simulator's seventh step, which was not committed then and is the thirty-seventh commit: the folder is that commit's site. So `lessons_simulator-*` shows seven step buttons, and `lessons_beginner-*`, `lessons_teachers-*`, `dashboard_student-*` and the `home-*` picture of the simulator card say "Seven" where `main` says "Six". 58 images; nothing printed a warning. **The 23 `home-*` pictures were taken once more at 21:39**, with the small finger under the words showing only the parts the story has reached and curled at the end: a change that was not committed then (the entry "late that night" under Design changes). For them `dist/index.html` in the working folder was replaced by the homepage as it stood; the other 40 files of `dist/` are the 21:15 build. The two `lessons_simulator-*` pictures were taken again at 22:06 from `dist/` as built at 22:05, which has the change to how the Simulator moves (the thirty-ninth commit, not committed then): at rest the page looks as it did. |
| `team-no-made/` | Team without the line on what each person made, morning of 2026-11-30, from a build of the working folder (the change was not committed then). `team-rows-1440.png` and `team-rows-390.png`: the four rows at the two widths. `team-1440.png` and `team-390.png`: the whole page. |
| `kit-today/` | The Kit with "A physical prototype." first under "Built", morning of 2026-11-30, from a build of the working folder (the change was not committed then). `today-1440.png` and `today-390.png`: the "What exists today" block at the two widths. `kit-1440.png`, `kit-390-a.png` and `-b.png`: the whole page. |
| `sim-navy/` | The Simulator with its navy stage, midnight of 2026-11-29, from a build of the thirty-ninth commit with the simulator's five files laid over it. `before-and-after-step-3.png`: the whole page before and after. `stages-1-to-6-1440.png`: the stage in steps 1 to 6. `page-step-5-1440.png`, `page-step-7-1440.png` (the finger and its 3D view) and `page-step-5-390.png`: whole pages. `four-bar-into-six-bar.png`: four frames of the lift's switch. `the-three-candidates.png`: the three colourings Lingbo chose from, beside the page as it was. |
| `sim-fluid/` | How the Simulator moves since the change of 2026-11-29 (the thirty-ninth commit, on `LZ-C5.2` only). `simulator-before.gif` and `simulator-after.gif`: ten seconds each of the same mouse doing the same things on the thirty-seventh commit's simulator and on the new one, the red dot being the pointer. `press-away-before.png` and `press-away-after.png`: five frames round a press away from the handle. `four-bar-into-six-bar.png`: six frames of the lift's four-bar growing into its six-bar. |
| `sim-lift/` | The simulator's new step 5, "A parallelogram lift", 2026-11-29, from the same build. `lift-six-positions-1440.png`: the stage with the four-bar above and the six-bar below, each at the bottom, part way and the top of its travel. `step-5-four-bar-1440.png` and `step-5-six-bar-1440.png`: the whole page. `step-5-four-bar-390.png` and `step-5-six-bar-390.png`: on a phone. `step-4-before-it-1440.png` and `step-6-new-words-1440.png`: the steps on either side. `lessons-page-simulator-section-1440.png`: the Lessons page's list of the seven steps. |
| `vex-prices/` | The Problem with VEX's row filled in, 2026-11-29. `crop-table-1440.png` and `crop-table-390.png`: the comparison at both widths. `crop-window-costs-1440.png`: "How we compare" open, at the cost to go further and the rules. `window-1440.png` and `window-390.png`: the whole window. `problem-1440.png`, `problem-390-a.png`, `-b.png`: the whole page. |
| `progress-finger/` | The row under the homepage story's words, taken again at 21:43 on 2026-11-29, with the finger built as the story goes and curled at the end (not committed then). `finger-builds-and-curls-1440.png`: the words and the row at eight steps, twice their size: the four captions, then four frames of the curl. `before-and-now-1440.png`: the page as committed (the thirty-seventh commit) above and the change below, at five steps. `progress-finger-enlarged.png`: the finger four times its size, before and now, on the first screen, at the last caption and at the end of the story. `phone-390.png`: five steps on a phone. `first-screen-1440.png`, and `story-1440.png`, 21 steps of the story. `words-column-before-and-now.png` is older, from 20:42: the four dashes above and the finger as it was then below. |
| `compact-words/` | The homepage story as it stood on the night of 2026-11-29 (the thirtieth commit), before the row under the words changed, against the late evening's. `first-screen-1440-before.png` and `first-screen-1440.png`: the first screen. `story-1440-before.png` and `story-1440.png`: 21 steps of the story on one sheet each. `story-1280x720.png` and `story-1024x768.png`: the same 21 steps at two other window sizes. |
| `hand-beside/` | The homepage story as it stood from the late evening of 2026-11-29 until that night (taken at 19:15), the words on the left and the hand as large as fits beside them inside the page's column, against that morning's. `first-screen-1440-before.png` and `first-screen-1440.png`: the first screen. `story-1440-before.png` and `story-1440.png`: 21 steps of the story on one sheet each. `story-1024x768.png`, `story-1280x720.png`, `story-1920x1080.png`: 26 steps at other window sizes. |
| `hand-stage/` | The caption version of 2026-11-29 that `hand-beside/` replaced: the homepage story before and after the hand was given the whole stage. `first-screen-1440-before.png` and `first-screen-1440.png`: the first screen. `story-1440-before.png` and `story-1440.png`: 21 steps of the story on one sheet each. `story-1024x768.png`, `story-1280x720.png`, `story-1920x1080.png`: 24 steps at other window sizes. |
| `rehearsal-before-2026-11-25/` | The same pages as they stood at commit `a420005`, before the overhaul, to set beside the new ones. 65 images. |
| `model-stills/` | What `scripts/model-stills.mjs` writes: the hand and the finger on a clear background, before they are cropped into `public/images/`. |
| `problem-v2/` | The rebuilt Problem page and The Kit at both widths; `motion-drawing-1` to `-3` and `motion-table-1` and `-2`, frames of the page moving; `window-1440.png` and `window-390.png`, "How we compare" open; `crop-kit-cost.png`, The Kit's cost table. `problem-robotics/`, the morning's pictures, was deleted. |
| `poster-final/` | The Kit and the Roadmap after the final prototype poster's graphics went in on 2026-11-24, at both widths; `circuit-1440.png` and `circuit-390.png` are the circuit alone, and `circuit-poster-and-site.png` is the poster's diagram above the redrawing. |
| `rehearsal-models/` | The Kit and the CAD page frame by frame, so the 3D models show. |
| `kit-final-v3/` | `kit-models-before-after.png`: The Kit's hand and finger as they were and as they are. `lesson-1-steps-before-after.png`: Lesson 1's five step models, the same way. Each model was held still and seen from one side. |
| `rehearsal-teacher/` | Lesson 1 as a teacher sees it, with the teacher notes. |
| `offline-copy/` | The demo path taken from the unzipped offline copy. |
| `poster-before/` | Five pages as they stood before the poster pass of 2026-11-18. |
| `baseline/` | The site before the rebuild of 2026-11-17: what GitHub shows. |

All but the last two were taken again on 2026-11-18.

**The newest offline copy is
`~/workspace/HelpingHand-site-offline-2026-11-29-fluid-simulator.zip`** (18 MB), built on
2026-11-29 at 22:12 from `dist/` as built at 22:05. It is the thirty-eighth commit's site,
which is the site that is live since pull request 9, plus one change that was not committed
then and is the thirty-ninth commit: the Simulator moves fluidly. So the copy is that
commit's site. Its 41 site files are that `dist/`, compared file by file after
unzipping. Served by its own `serve.py` and opened in headless Chrome: on step 5 a press away
from the handle glided the lift there over a few frames, step 7 loaded with its 3D finger,
Home loaded and Lessons listed seven step links, with no script error. It was not put through
the full check below. Line 2 of its `HOW-TO-OPEN.txt` says what it holds; the rest of that
file, `serve.py` and VEX's manual are the earlier copy's. Open it to feel the new simulator.
Three zips are in `~/workspace/` until Lingbo says which go: this one, `finger-curl.zip`
(what is live) and `vex-prices.zip` (what was live before pull request 8). Lingbo's word was
to keep one.

**The offline copy of the site that is live is
`~/workspace/HelpingHand-site-offline-2026-11-29-finger-curl.zip`** (18 MB), built on
2026-11-29 at 21:43. It is the copy described in the next paragraph with one file changed,
`index.html`: Home with the small finger under the story's words built as the story goes
and curled at the end, a change that was not committed when the copy was made. So it is the
thirty-seventh commit's site plus that change, which is the thirty-eighth commit's site and
the site that is live since pull request 9. Its 41 site files are a build made in a
private copy of the working folder, compared file by file after unzipping. Served by its own
`serve.py` and opened in headless Chrome, Home loaded with no script error, the finger
showed one part on the first screen and four at the last caption and was curled at the end,
and the Simulator, The Kit and The Problem answered. It was not put through the full check
below. Line 2 of its `HOW-TO-OPEN.txt` says what it holds; the rest of that file, `serve.py`
and VEX's manual are the earlier copy's. Open it to see exactly what is live.

**One older offline copy is kept, `vex-prices.zip`, described further down. The copy
described in this paragraph and the next was deleted on 2026-11-29 at 22:13**, when
`fluid-simulator.zip` was written: `finger-curl.zip` holds everything it held. What it was:
`~/workspace/HelpingHand-site-offline-2026-11-29-lift-step.zip` (18 MB), built on
2026-11-29 at 21:21 from `dist/` as built at 21:15. It is the working folder's site at that
time: the thirty-sixth commit, which is the site in `main` after pull request 8 (the small
finger under the homepage's words traced from the CAD, and "Dashboard" for "Student
dashboard"), plus the simulator's seventh step, which was not committed then and is the
thirty-seventh commit: the copy is that commit's site. Its 41 site
files are that `dist/`, compared file by file after unzipping. Served by its own `serve.py`
and opened in headless Chrome: the Simulator opened on step 5 and on step 7, the six-bar was
dragged to the top (277 up), Lessons listed seven step links in the site's own font, the
one-click student link landed on a page titled "Dashboard", and Home loaded, with no script
error. It was not put through the full check below. Line 2 of its `HOW-TO-OPEN.txt` says what
it holds, and the demo path in that file says "Dashboard"; the rest of the file, `serve.py`
and VEX's manual are the earlier copy's. It is the thirty-seventh commit's site: the new
simulator step included, and Home as it was before the change to the small finger.

It took the place of `~/workspace/HelpingHand-site-offline-2026-11-29-cad-finger.zip` (built
at 20:51, the thirty-fifth commit's site), which was deleted at 21:22: the two sessions at
work agreed it, since this copy holds everything that one held. Lingbo's word was to keep one
copy; the older one below is kept only until Lingbo says which goes.

**The offline copy of the site that was live until pull request 8 is
`~/workspace/HelpingHand-site-offline-2026-11-29-vex-prices.zip`** (18 MB), built on
2026-11-29 at 20:32. It holds the same site as the thirty-fourth commit and as `main` after
pull request 7. It was built before that commit, from a clean copy of the thirty-third
commit with the two changed files laid over it (not from the working folder, because another
session was at work there), and the commit changed no site file after it. It differs from
the copy before it in one file, `problem/index.html`. Line 2 of its `HOW-TO-OPEN.txt` was
rewritten after the commit to name it; the rest of that file, `serve.py` and VEX's manual
are the earlier copy's.

It was checked in full on 2026-11-29: unzipped afresh, served by its own `serve.py`, and
opened in headless Chrome with every other host made unreachable, as in a room with no
network. All 41 files come back byte for byte. The 16 pages load at 1440 and at 390 px wide
with no script error, nothing asked of another host, nothing that failed to load, no
sideways scroll, no broken picture, and the site's own font. All 8 models on the pages load
in their viewers, and the 7 model files are real. The 56 links inside the site open, 38 of
them to a place on a page, and the simulator's six step links each open their step. The one
download opens. `/lessons/` and `/roadmap/` send the visitor on, and the two one-click demo
links land on their dashboards. 45 of 45 checks. The one thing that needs the network is the
button on The Problem that loads VEX's manual from VEX's server: in the room, open the copy
of the manual in the zip (215 pages). Not checked: a real Windows laptop, and the 102 links
that leave the site.

**The eleven copies described from here down were deleted on 2026-11-29**, when Lingbo said
to delete the old offline zips and keep one. What follows is the record of what each held.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-29-progress-finger.zip`
(18 MB), built on 2026-11-29 at 20:23 from the working folder: the thirty-second commit
plus the seventh change of that day. It holds the same site as the thirty-third commit,
which was made after it with no change to the site's files; its `HOW-TO-OPEN.txt` still
says that change is not committed. It is the copy described in
the next paragraph with the homepage's row under the words changed: the progress a small
finger, "Skip animation" an arrow. Its 41 site files are `dist/` as built, compared file by
file after unzipping. Line 2 of its `HOW-TO-OPEN.txt` says what it holds; the rest of that
file, `serve.py` and VEX's manual are the earlier copy's.

The copy before that is `~/workspace/HelpingHand-site-offline-2026-11-29-arduino-page-removed.zip`
(18 MB), built on 2026-11-29 at 20:08 from the working folder: the thirty-first commit plus
the removal of "Test your code". It holds the same site as the thirty-second commit, which
was made after it with no change to the site's files; its `HOW-TO-OPEN.txt` still says the
removal is not committed. Its 41 site files are `dist/` as built. Five fewer than the copy before: the page, its script, its styles, the sketch, and a
script the page shared with the simulator, which is now part of the simulator's own.
Unzipped and served by its own `serve.py`, all 41 came back byte for byte, and the page's
address and the sketch's both answered "not found". Its `HOW-TO-OPEN.txt` lost the page's
step in the demo path, the line about Safari and the hand, and the closing section on
driving the real hand; line 2 says what the copy holds. `serve.py` and VEX's manual are the
earlier copy's. `screenshots/rehearsal/` is the same build.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-29-compact-words.zip`
(18 MB), built on 2026-11-29 at 20:02 from the thirtieth commit, `8651ef7`: its 46 site
files are `dist/` as built from that commit. It is the copy described in the next paragraph
with the homepage's words as a compact column and the hand a little larger. Line 2 of its
`HOW-TO-OPEN.txt` says what it holds; the rest of that file, and VEX's manual, are the
earlier copy's.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-29-even-sides.zip`
(18 MB), built on 2026-11-29 at 19:15 from the working folder: the twenty-eighth commit
plus the fourth change of that day. It holds the same site as the twenty-ninth commit,
which was made after it with no change to the site's files; its `HOW-TO-OPEN.txt` still
says that change is not committed. It is the copy described in
the next paragraph with the homepage's hand kept inside the page's column. Its 46 site
files are `dist/` as built, compared file by file after unzipping, and VEX's manual in it
is the same file, carried over. Line 2 of its `HOW-TO-OPEN.txt` says what it holds.
`screenshots/rehearsal/` is the same build.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-29-hand-beside.zip`
(18 MB), built on 2026-11-29 at 17:57 from the working folder: the twenty-seventh commit
plus the third change of that day. It holds the same site as the twenty-eighth commit,
which was made after it with no change to the site's files; its `HOW-TO-OPEN.txt` still
says that change is not committed. It is the copy described in the
next paragraph with the homepage's words back on the left and the hand as large as fits
beside them. Its 46 site files are `dist/` as built, compared file by file after
unzipping, and VEX's manual in it is the same file, carried over. Line 2 of its
`HOW-TO-OPEN.txt` says what it holds; the rest of that file is the earlier copy's.
`screenshots/rehearsal/` is the same build.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-29-stage.zip`
(18 MB), the caption version, built on 2026-11-29 at 17:08 from the working folder: the twenty-fourth commit plus
both changes of that day. It holds the same site as the twenty-sixth and twenty-seventh
commits, which were made after it with no change to the site's files; its `HOW-TO-OPEN.txt` still says the two
changes are not committed. It is the copy described in the next
paragraph with one more thing in it, the homepage's hand in the middle of the whole
stage. Its 46 site files are `dist/` as built, compared file by file after unzipping, and
VEX's manual in it is the same file, carried over. Served by its own `serve.py`, Home,
Lessons, the Simulator, For teachers, The Kit, Team, the hand's data and the font came
back. Line 2 of its `HOW-TO-OPEN.txt` names both changes; the rest of that file is the
earlier copy's. `screenshots/rehearsal/` is the same build.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-29-lessons.zip`
(18 MB), built on 2026-11-29 at 16:22 from the working folder: the twenty-fourth commit plus
the first change of that day only. It holds the same site as the twenty-fifth commit, which
was built on its own and compared with it. It has the same four things in it as the
zips below, and VEX's manual in it is the same file, carried over. Its 46 site files are
`dist/` as built. Unzipped and served by its own `serve.py`, Home, Lessons, the Simulator
and For teachers at their new addresses, Lesson 1's CAD part, the student dashboard, The
Problem, The Kit, Team and the hand's data all came back, and the two old addresses did
not. Its `HOW-TO-OPEN.txt` says the nav has four links and where the two pages are. If the
homepage's hand changed after 16:22 that day, this copy does not have it. The four older
zips were left as they were.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-25-judge.zip`
(18 MB), built on 2026-11-25 at 13:35 from the working folder: the twenty-third commit plus
the fixes from the judge's read. It holds the same site as the twenty-fourth commit, which
was made after it with no change to the site's files; its `HOW-TO-OPEN.txt` still says the
fixes are not committed. It has the same four things in it
as the zips below, and VEX's manual in it is the same file, carried over. Its 46 site files
are `dist/` as built. Unzipped and served by its own `serve.py`, Home, The Problem, The Kit,
Lesson 1's CAD part, For teachers, Team, the simulator, the hand's data and a model all came
back, and The Kit was photographed from it with its fonts and its model. Its
`HOW-TO-OPEN.txt` says the simulator is in the nav. The three older zips were left as they
were.

The copy before it is `~/workspace/HelpingHand-site-offline-2026-11-25-design.zip`
(18 MB), built on 2026-11-25 at 12:57 from the working folder after the design overhaul.
It holds the same site as the twenty-third commit, which was made after it with no change
to the site's files; its `HOW-TO-OPEN.txt` still says the overhaul is not committed. It has the same four things in it as the two zips below:
`HandiWorks-Co.-Website/`, `serve.py`, `HOW-TO-OPEN.txt` and VEX's manual beside the site.
Its 46 site files match `dist/` byte for byte, and served by its own `serve.py` the fifteen
pages of the demo path, the old `/roadmap/` address, the two new stills, a model, the font,
the hand's data and Lesson 1's sketch all came back. `serve.py` now names the type of a
`.webp` picture, and `HOW-TO-OPEN.txt` says where VEX's manual is on The Problem (in the row
"The research, and VEX's own manual") and that the roadmap is on Team. No pictures were
taken from the unzipped copy this time: `screenshots/rehearsal/` is the same build. The two
older zips were left as they were: they are the site as pushed, to compare with.

The offline copy from prompt 8 was `~/workspace/HelpingHand-site-offline-2026-11-24.zip` on
the build machine (18 MB), with `HOW-TO-OPEN.txt` and a small `serve.py` inside. It was built
on 2026-11-24 at 12:53 and holds the same site as the twenty-first commit. It took the place
of the zip made at 11:29 the same day. It is larger because VEX's build manual sits in it,
`vex-v5-flex-build-instructions.pdf`, beside the site and outside the published folder: The
Problem loads that manual from VEX's server, which a room with no network cannot reach, and
`HOW-TO-OPEN.txt` says to open the file instead. It is VEX's file and must not be put
online. Served by its own `serve.py`, The Problem, The Kit and the Roadmap opened, with The
Problem's script. The pictures in `screenshots/offline-copy/` are from the zip of
2026-11-23: nine pages at both widths with no script error and no sideways scroll, and every
model and download served.

**A second zip sits beside it since 2026-11-24, 13:19:
`~/workspace/HelpingHand-site-offline-2026-11-24-first-visit.zip`.** It is the same folder
with the site rebuilt after the first-time-customer pass, and it is the one to open: it holds
the same site as the twenty-second commit. Just before that commit, at 14:38, a fresh build
matched all 44 of its files byte for byte. Its `HOW-TO-OPEN.txt` was written before the
commit and still says the pass is not committed. Served by its own `serve.py`, all 44 of its
files came back byte for byte the same as `dist/`. The session that made it was not allowed
to overwrite or delete the 12:53 zip, so both are there. The 12:53 zip is the twenty-first
commit's site: delete it (`rm ~/workspace/HelpingHand-site-offline-2026-11-24.zip`) or
rebuild a single copy with prompt 8.

The zip of 2026-11-22, a snapshot of the eighteenth commit with hand v11, was deleted that
evening too; an earlier session had not been allowed to. The zips of 2026-11-21 and
2026-11-19 were deleted when the next one was made. The
`HOW-TO-OPEN.txt` says to use Chrome or Edge and how to connect the hand. The zip of
2026-11-18
was deleted before that: it was made
before any address was added and before the hand changed, its "Talk to us" showed one
address, Lingbo's at NYU, and anyone opening it saw the site as it was that morning.
**Lingbo looks at the site through this zip and the pictures in `screenshots/`. Make both
again after any change, and delete the zip before it.**

Screenshots of the new hand are in `screenshots/hand-v11/`: the homepage frame by frame at
both widths, and `before-after-1440.png`, six frames of the old hand beside the new one.
They show the scroll story as it was that afternoon.

The scroll story of that evening is in `screenshots/hand-story/`: `story-1440.png` and
`story-390.png` are the whole scroll on one sheet at each width, `before-1440.png` is the
same scroll before the change, `opening-1440.png` is the first five seconds, and the
`home-*.png` files are single frames.

The story as it stands, with the hand Final v3, is in `screenshots/hand-final-v3/`, taken on
2026-11-23: `story-1440.png` and `story-390.png` are the whole scroll on one sheet at each
width; `four-into-one-1440.png` is the four fingers becoming one, in eighteen frames, and
`four-into-one-before-1440.png` is the same stretch as it was until that day;
`kit-finger-1440.png` is the finger beside "The kit" through one curl;
`test-your-code-1440.png` and `simulator-step-6-1440.png` are the two dashboard pages that
draw the same hand; `reduced-motion-1440.png` is what a visitor who has asked for less motion
sees. `rehearsal/` was taken again the same day, after the hand changed, and once more at
19:15 after The Kit's and the lesson's models did: all 15 pages of the demo path at both
widths, with no warning and no error. `rehearsal-models/` and `rehearsal-teacher/` were
taken again at 19:15 as well.

The story as it stood until 2026-11-23, with hand v11 in the colours of 2026-11-21, is in
`screenshots/hand-latest/`:
`story-1440.png` and `story-390.png` are the whole scroll on one sheet at each width,
`1-closed.png` to `9-logo.png` are single frames, `colours-1440.png` is twelve moments in
the old colours above the same twelve in the new, `palette.png` is the two sets of colours
as swatches, and `reduced-motion.png` is what a visitor who has asked for less motion sees.
The motion itself has not changed since 2026-11-19.

**`rehearsal/` and `rehearsal-teacher/` were taken again on 2026-11-19 at 16:05.** Until
then they were from the morning of 2026-11-18, before any address was added, so they showed
one address under Contact and in "Talk to us". The site itself has had all four since the
commits of 2026-11-18 and 2026-11-19. `offline-copy/`, `team-emails/` and
`contact-emails/` were taken again at 14:30 the same day, the first from the new offline
zip. `rehearsal-models/` stayed from 2026-11-18 until it was taken again on 2026-11-23;
`poster-before/` and `baseline/` are still from then, and are kept as the "before" pictures.

The story as it stood at midday on 2026-11-19, with the turn round the flat hand, is in
`screenshots/hand-litter/`: `story-1440.png` and `story-390.png` are the whole scroll
on one sheet at each width, `1-closed.png` to `6-littered.png` are single frames,
`page-1440.png` and `page-390.png` show the parts behind the rest of the page, and
`reduced-motion.png` is what a visitor who has asked for less motion sees.

The story of that morning, with the upright hand that opens and the hand in parts, is in
`screenshots/hand-opens/`: `story-1440.png` and `story-390.png` are the whole scroll on one
sheet at each width, `1-closed.png` to `6-apart.png` are single frames at 1440 px, and
`reduced-motion.png` is what a visitor who has asked for less motion sees. The "Talk to us"
band with all four addresses is in `screenshots/talk-to-us/`.

The footer with everyone's address is in `screenshots/contact-emails/`: `footer-home-1440.png`,
`footer-768.png` and `footer-390.png` are the footer alone at three widths, and the `team-*`
and `kit-*` files are those two pages whole.

## To do

Tick an item by changing `[ ]` to `[x]`. Add what you find missing.

### Put it on GitHub

Lingbo does these. `main` is the live site, and it changes only when Lingbo merges.

- [x] Commit and push the branch. Done on 2026-11-18, as `LZ-C5.2`. That push needed
  `gh auth refresh -h github.com -s workflow` once on the build machine, because the branch
  changes the deploy workflow and GitHub refuses that from a login without the `workflow`
  permission.
- [ ] Look at the build: `screenshots/rehearsal/`, then `screenshots/rehearsal-models/` and
  `screenshots/kit-final-v3/` for the 3D models. `screenshots/baseline/` is the site on GitHub, and
  `screenshots/poster-before/` is five pages before the poster pass.
- [ ] Tell Golam, Billy and Clarence. This did not happen before the merge: Lingbo asked on
  2026-11-21 for the branch to be merged as it stood. Pull request 6 carries a summary for
  them. What each should hear:
  - Golam: his `index.html` changed. Of its 2,188 lines, 2,042 were removed and 736 added.
    His four captions and his five colours for the hand are kept. Its model and the code
    that bends it were replaced on 2026-11-18 by an export from the CAD, hand v11, and that
    evening the scroll story was rewritten to do what each caption says, with his camera
    moves and the Anime.js library taken out: see
    [The hand on the homepage](#the-hand-on-the-homepage). His three curl commits of that
    morning are no longer in the file, because the joints are no longer set by hand. The
    colours, fonts, nav, buttons and words around the hand changed too: see
    [Design changes](#design-changes). His logo is on every page as a tracing from the
    poster, and the real file would replace it.
  - Billy: `app/` leaves the repo, so pull requests 1 to 4 no longer fit `main`. His
    Lesson 1 is on the site as a draft, waiting for his review. His finger video is no
    longer shown on the homepage: a finger drawn from the current CAD is in its place. The
    file is still in `public/videos/`.
  - Clarence: he took his simulator out of `main` himself on 2026-11-18, so the merge no
    longer touches it. This branch removes `app/` and the old workflow, which his simulator
    branch builds on: see [For the team to decide](#for-the-team-to-decide).
  - All three: the `/version-1/` address stops existing. The `version-1` branch stays.
- [x] `git fetch`, then check that edits made on `main` are not lost. Done on 2026-11-21:
  this branch held `main` up to `7b2cf6d`, and `main` was four commits ahead with no file
  different, so the merge took nothing of a teammate's away. From now on `main` holds the
  rebuilt homepage, so a teammate's edit to `index.html` starts from the new markup.
- [x] Merge into `main`. Done on 2026-11-21, as pull request 6. Whether the "Deploy site" run
  passed and what the live site showed is in that pull request's conversation.
- [x] Merge into `main` again. Done on 2026-11-29, as pull request 7, up to the thirty-fourth
  commit. Its conversation holds what the run and the live site showed.

### Who owes what

Nothing here blocks a prompt. Each item ships as a labelled placeholder until it arrives,
then goes in with prompt 10.

**The last day for a teammate's file is Wednesday 2026-11-25.** Lingbo set it on 2026-11-21.
What has not arrived by then stays a labelled placeholder on Dec 1.

- [x] **Lingbo:** the latest motor housings, as CAD in `~/workspace/SLDP CAD`. They came on
  2026-11-22: `Final Housing and Base/`, and the hand built round them, `Final v3/`. The hand
  on Home was exported from Final v3 on 2026-11-23, and The Kit's two models and Lesson 1's
  five step models followed that evening.
- [ ] **Lingbo:** the roadmap. Since 2026-11-24 the page shows the four next steps from the
  final prototype poster; anything fuller is still to write.

- [ ] **Golam:** the HandiWorks Co. logo as an SVG or a large PNG. Until then the site shows
  a mark traced by hand from the poster image (`src/components/Logo.astro`, with copies in
  `index.html` and `public/favicon.svg`). Goes on the nav, the footer and the browser tab.
- [ ] **Clarence:** the circuit diagram as an image file, and a look at the redrawing. Since
  2026-11-24 The Kit shows the final poster's circuit, redrawn by hand from the poster picture
  (`src/components/CircuitDiagram.astro`). His file would replace it or correct it.
- [ ] **Billy:** a review of Lesson 1. Prompt 11 applies it.
- [ ] **Billy:** wiring and assembly photos or diagrams. His branch has stand-ins. Goes on
  Lesson 1.
- [ ] **Everyone:** a bio of two or three sentences and a photo. Goes on Team. Since
  2026-11-24 the Team page no longer says "Photos and bios to come": it shows initials until
  a photo is in `src/lib/team.ts`.
- [ ] **The team: a photo or a short video of something printed and moving.** Every picture
  on the site is a drawing from the CAD. One real finger curling would do more for a visitor
  than anything else on this list. Goes on Home, The Kit and For teachers.
- [ ] **The team: what is on offer.** A kit for sale, the files and a parts list for free, or
  a pilot with a few classrooms; and whether the printed parts come printed. Until it is
  decided, "Request a kit" is followed by "Kits are not for sale yet", and The Kit's parts
  list says "printed" or "bought" without saying by whom.
- [ ] **The team: one address to write to**, and how soon someone answers. "Request a kit"
  still opens an email to all four personal addresses.
- [ ] **The team: the grade band and the standards** the lessons meet (for example NGSS
  engineering design). For teachers has neither, because nobody has written them down.
- [ ] **The team: the tools.** For teachers and The Kit say "small hex keys". Whether
  anything has to be soldered, and which key sizes, is not in the CAD notes.
- [ ] **Billy: Lesson 1 with a DC motor.** On 2026-11-24 Lingbo said the hand uses DC motors,
  and the lesson's hardware and software parts were rewritten from a servo to one DC motor on
  the motor shield (terminal M1, button on pin 2, the battery on the shield's power
  terminal, a run time of 1.5 s in place of two angles). The program
  (`public/downloads/lesson-1-finger.ino`) was written from the shield library's
  documentation and has never been compiled or run. Read it, try it on a real finger, and
  send the wiring picture: the page has none.
- [ ] **Lingbo: VEX's three prices, looked at once in a browser.** Since 2026-11-29 the
  comparison gives $1,284.99 (the Competition Starter Kit), $18.99 (the Winch and Pulley Kit)
  and $2,149.99 (the Competition Super Kit). They came from search results, because VEX's
  store refuses the tools on the build machine, and the page says so in three places. The
  pages to open: `https://www.vexrobotics.com/v5-competition-starter-kit.html`,
  `https://www.vexrobotics.com/276-1546.html` and
  `https://www.vexrobotics.com/v5-competition-super-kit.html`. A price that differs goes in
  `src/data/compare.ts`, in the row with `key: 'vex'`. Once they match, "from search
  results" can come out of the cells, the line under the table and the window's rule.
- [ ] **The team: what the kit would sell for**, or a sentence saying no price is set. The
  site gives the cost of the parts and nothing else, beside other makers' selling prices.
- [ ] **The team: which motor is $1.16.** The cost table lists six DC motors at $1.16 and
  two Adafruit motor shields. The CAD's Final v3 is built round VEX 393 motors, three L298N
  drivers and a 9 V block. A judge who knows motors will ask which is the real hand.
- [ ] **The team: how long one finger and one hand take to print**, and how much plastic.
  Lesson 1's "Before class" note and For teachers both need it: a class of 24 is six hands.
- [ ] **Billy: the "Change it" step** at the end of Lesson 1's CAD part, added on
  2026-11-25, and whether the part still fits one session at 55 minutes.
- [ ] **Lingbo: a look at the small finger under the homepage's words**, changed late on
  2026-11-29: only the parts the story has reached are drawn, and the whole finger curls
  down at the end. It is the thirty-eighth commit and went into `main` with pull request 9
  when Lingbo said "push and merge with main", on the report and the pictures. The pictures
  are in `screenshots/progress-finger/` (`finger-builds-and-curls-1440.png` first), and the
  offline copy `finger-curl.zip` has it to scroll. Still open: what Lingbo thinks of it once
  seen moving, and which of the three offline zips to keep (`fluid-simulator.zip`,
  `finger-curl.zip`, `vex-prices.zip`).
- [ ] **Lingbo: a try of the Simulator as it moves now**, changed late on 2026-11-29. It is
  the thirty-ninth commit, pushed to `LZ-C5.2` when Lingbo said "push to the branch" on the
  report and the clips, and not in `main`: `screenshots/sim-fluid/simulator-before.gif` and
  `simulator-after.gif` show it, and the offline copy `fluid-simulator.zip` has it to drag.
  It was judged from frames, not by hand, so say if it is too slow, too quick, or coasts too
  far. Still open: that, and whether it goes into `main`.
- [ ] **Lingbo: a look at the simulator's new step 5, "A parallelogram lift"**, added on
  2026-11-29. It is the thirty-seventh commit, pushed to `LZ-C5.2` when Lingbo said "push to
  the branch", and in `main` since pull request 9: the pictures are in `screenshots/sim-lift/`,
  and the offline copies `finger-curl.zip` and `fluid-simulator.zip` have it to drag. Still open:
  what Lingbo thinks of it. Its words are Claude's; Billy has not read them either.
- [ ] **Lingbo:** titles and one-line summaries for Lessons 2 to 4. The site and Billy's
  branch disagree. Goes on Lessons. Lesson 2 still promises a gear train, which the hand
  does not have: its page says where the gears go is not decided.
- [ ] **Lingbo:** the published slides link for Lesson 1. "Open slides" stays hidden until
  then.
- [ ] **Lingbo:** a licence for the CAD files, before any CAD download is offered. Lesson 1's
  CAD page says the example files are on hold for this reason.

### For the team to decide

- [x] **Which hand the site shows.** Decided by Lingbo on 2026-11-21: neither of the two
  below. Both are out of date, new motor housings are coming, and Home and The Kit are both
  exported from that one CAD. How the question stood before that:
  since 2026-11-18 the homepage shows hand v11, the newest
  CAD: the palm built for Lingbo's own finger housing, with the thumb as a module. On it a
  finger curls to 53.5°, because that housing gives the carriage 18 mm to travel. The Kit
  page still shows hand v10 and finger module v4, with v10's numbers: an M3 threaded rod, a
  90° curl, a module 282 mm long, "CAD v10". The two pages disagree until one hand is
  picked. The CAD notes say the same thing from their side: two hands are current (v11, and
  "v10 full curl" with a 90° curl) and one finger module has to be chosen. Lingbo's call.
  - If v11: add `hand-v11` and a finger v5 entry to `scripts/step_to_glb.py`, run it, and
    change the Kit page's two models, their captions, and the rows Finger drive, Finger
    curl, Finger module, Size and Status, from hand v11's README in the CAD folder.
  - If the 90° hand: point `HAND` in `scripts/hand_motion.py` at its folder and bring the
    part names up to date (its header says how), and the Kit page needs its models
    re-exported for finger v5 all the same.
- [x] **The Kit page still shows hand v10.** Done on 2026-11-23, when Lingbo said "update
  everything based on the CAD": see [Design changes](#design-changes). The Finger drive row
  says "a lead screw" and no more, because of the open point at the end of this item. How it
  stood: its two models are the old hand and the old
  finger, and the numbers beside them are the old hand's: an M3 threaded rod, a 90° curl, a
  finger module 282 mm long, an electronics box, "CAD v10, 17 Nov 2026". On Final v3 a finger
  curls to 72°, its motor housing is 130 mm long and 33 mm wide, the electronics sit under
  one curved shell on the back of the hand, and the flat hand is about 32 × 26 × 11 cm.
  Lingbo asked on 2026-11-23 for the new CAD in the site's animations, which Claude read as
  the moving hand and not this page. To bring it up to date: add Final v3's hand
  (`Final v3/OPEN IN CAD/Final_v3.step`) and one finger of it to `scripts/step_to_glb.py`,
  run it, and change the two models, their captions, the "Electronics box" line and the rows
  Finger drive, Finger curl, Finger module, Size and Status from `Final v3/README.md`. The
  Finger drive row needs Lingbo's word first: the final housing's carriage and lead screw are
  not in the CAD yet.
- [x] **Billy's finger video.** Decided by Lingbo on 2026-11-21: delete the file. Deleted the
  same day; it is in the history up to commit `4e46fcb`. It showed the older upright finger coming apart and going
  back together. A live finger from the CAD took its place on 2026-11-18. If that stays,
  delete `public/videos/finger-hero-transparent.webm` (2.6 MB, no page asks for it now). If
  the video should come back, it needs rendering again from the current finger.
- [x] **Servo or DC motor.** Decided by Lingbo on 2026-11-24: "we are using DC motors".
  Lesson 1 was rewritten for one DC motor the same day: see
  [Design changes](#design-changes) and, for what Billy still has to check,
  [Who owes what](#who-owes-what). How it stood: Lesson 1 taught a positional servo while the
  hand on The Kit page is driven by DC motors.
- [x] **288 mm or 282 mm.** Neither, since 2026-11-23: Final v3's finger module is 291 mm
  from the rear of its housing to the fingertip, the lesson's step models are cut from it,
  and the lesson and The Kit both say 291. Before that the lesson said 288 mm, the CAD notes
  gave the older finger module as 282 mm, and Billy's step models came from an older file.
- [x] **Light or navy stage on the homepage.** Light, decided by Lingbo on 2026-11-21. Light
  is built. Navy with white captions is
  the option not taken, and it has not been built to compare.
- [x] **Clarence's finger simulator.** Decided by Lingbo on 2026-11-21: it stays out, and the
  team builds its own. He merged it into `main` on 2026-11-18 and removed it
  20 minutes later. It is on his branch `feature/interactive-finger-module` and nowhere
  else. It was built on the old site: its page is `lessons/finger-module/`, it points the
  old homepage's Lessons buttons at that page, and it embeds itself in `app/`, which this
  branch removes. The simulator itself is one script and one stylesheet with no server. It
  was tried in this branch on 2026-11-18 and it works inside Lesson 1's overview page, in
  the site's look, with his two files untouched. The patch that does it is on the build
  machine at `~/workspace/HelpingHand-finger-simulator-in-lesson-1.patch`. It was made
  against `main` with the simulator in it, so his two files have to be brought over from
  his branch first. Ask Clarence why he took it out, then decide whether it goes in
  Lesson 1.
- [ ] **Pull requests 1 to 4** (Billy, 2026-10-28: the server app with real login). The site
  is a static mock through Dec 1 and real login is a Roadmap item, so they can be closed, or
  left open as the start of that work. Billy's call.
- [ ] **Branch `nov15-hand-model`.** `main` holds the later version of the same homepage
  update. Delete it or keep it. Golam's call.

### Not checked yet

- [ ] A real phone. Phone widths were checked in headless Chrome only.
- [ ] A real Windows laptop, opening the offline copy with no network.
- [x] The offline copy with no network, in headless Chrome. Done on 2026-11-29: every page
  at both widths, every link inside the site, every model and the download. What was checked
  is with [the offline copy](#on-the-build-machine).
- [ ] Hover states and the page-to-page cross-fade, which a screenshot cannot show.
- [ ] How the scroll story feels under a real mouse wheel, trackpad and finger. Its poses
  were checked frame by frame; its smoothness in motion can only be judged by scrolling it.
- [x] `npm run check`. Installed and run on 2026-11-21 (`@astrojs/check`, `typescript`,
  `@types/node`): no errors, no warnings, 36 hints, all of them about a deprecated name in
  `src/content.config.ts`.

### After any change

Run prompt 8 again, because the offline copy is a snapshot, then prompt 9. When a teammate
sends content, use prompt 10. When the team has reviewed Lesson 1, use prompt 11. All four
are under [Prompts in use](#prompts-in-use).

What waits until after Dec 1 is under [Not in this plan](#not-in-this-plan).

## Design changes

Newest first. Each entry says what changed and why, then what was decided during the work and
not by Lingbo, with the option not taken. Say so if any of those should change.

### 2026-11-30, morning: Team no longer says what each person made

Lingbo: "for the team page remove contributions". Each person's row carried one line on what
they made, since 2026-11-29 ("Wrote Lesson 1, Build a Finger.", "Built the homepage and its
moving hand.", "Built the team's first finger simulator.", "Designed the hand and built the
rest of this site."). The four lines are gone. A row is the picture or initials, the name,
the role and the address, and each row is 93 px high at 1440 px wide.

Two files: `src/pages/team.astro` no longer prints the line, and `src/lib/team.ts` no longer
holds it (`made` is out of the data, since nothing else read it). A bio, when a person sends
one, takes the place under the name. Built in a private copy: 18 pages, `astro check` with no
errors, no script error on the page, and none of the four sentences is in the built page.
`screenshots/team-no-made/team-rows-1440.png` and `team-rows-390.png` are the rows at the two
widths; `team-1440.png` and `team-390.png` are the whole page. Committed, pushed and merged
into `main` the same morning, as pull request 10, when Lingbo said "push and merge with
main".

**Decided here, not by Lingbo.** "Contributions" was read as those four lines: the page has
nothing else that says who did what. The roles ("Programming Lead") stay, since they are the
poster's titles, and so does the Roadmap. The lines were deleted from the data and not only
hidden: nobody on the team had confirmed them, and this file keeps their words above.

### 2026-11-30, morning: The Kit says there is a physical prototype

Lingbo: "for the what exists now we have a physical prototype. and for not yet list other
fingers for other lessons". It is the "What exists today" block under The Kit's title, and
it answers what the site review had left open ("Whether anything has been printed", the third
of its open points below).

| List | Before | Now |
|---|---|---|
| Built | Opened with "The design of the whole hand: the 3D models on this page." | Opens with "A physical prototype." The four lines that were there follow it |
| Not yet | Opened with "The first full hand is not printed yet." | Opens with "Other fingers for the other lessons are not built yet." The other three lines are as they were |

One file, `src/pages/kit.astro`. Built in a private copy: 18 pages, `astro check` with no
errors, no script error on the page. `screenshots/kit-today/today-1440.png` and
`today-390.png` are the block at the two widths; `kit-1440.png` and `kit-390-a.png` are the
whole page. Committed and pushed to `LZ-C5.2` that morning, when Lingbo said "push to the
branch"; not merged into `main`.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The line is "A physical prototype." and no more | It is all Lingbo said. No CAD note records a print, so the site cannot say which version it is, or whether it is one finger or the whole hand | "A physical prototype of the hand." |
| It is the first line under "Built" | It is what a judge asks first, and the review had kept that place for it | Last, after the three links |
| "The first full hand is not printed yet." is gone | Beside "A physical prototype." the two contradict each other if the prototype is the hand, and if it is one finger the new line under "Not yet" says what is missing | Keeping it |
| "Other fingers for the other lessons are not built yet." | Lingbo's words made a sentence, like the three lines under it. The summaries of Lessons 3 and 4 already promise "a third finger, a third mechanism" and "a fourth finger" | Naming Lessons 2 to 4, whose titles are not settled |

**Left as it was, for Lingbo to say.** Three places still say Final v3 is not printed, and
none of them is on the site: the Home row of `README.md` ("which has not been printed"), and
two lists in this file. They are true or not depending on what the prototype is. Lesson 1
still says "How long one finger takes to print has not been measured yet."

### 2026-11-30, small hours: a pass for consistency and clarity, planned by four reviewers and built by six sessions

Lingbo: "you are a professional designer, using multiple specialized agents and skills
generate a plan to improve the consistency and clarity of the site including information
density, site layout, and site coloring (keep it to its current color palette) and then
assign tmux window agents to implement these changes", and then "continue when the agents
finish without me".

**How it was done.** Four reviews of commit `57b7681`, each a separate agent with design
skills loaded: information density (`impeccable`, the taste skill), layout (`impeccable`, `emil-design-eng`), colour inside the existing palette
(`impeccable`, `dataviz`), and a measured audit of every page at 1440 x 900 in Chrome. Their
51 findings were sorted into one plan: built, held for Lingbo, or not built. Six sessions in
a tmux session called `hh-design` then built it, each owning a set of files: `hd-system`
(shared styles, footer, Team, 404, styleguide), `hd-problem` (The Problem), `hd-kit` (The Kit,
For teachers), `hd-lessons` (the Lessons page, Lesson 1), `hd-app` (Simulator, dashboards,
Classroom demo) and `hd-home` (the homepage below its story). The plan, the four reports and
each session's before-and-after sheets are in `screenshots/design-pass/` (`plan.md`,
`reports/`, and a folder per session).

**Committed and pushed to `LZ-C5.2` at 04:45 on 2026-11-30**, when Lingbo said "push
everything" to another session; not merged into `main`. Until then it sat in the working
folder on top of `57b7681`: 32 changed files, this one and `README.md` among them, and one
new one, `src/components/ClosingBand.astro`. It went in as two commits, the fix to Play
below by itself and the rest together. The site builds (18 pages), `npm run check`
shows no errors, and `npm run shots` prints no script error and nothing loaded from another
site on any page. `screenshots/rehearsal/` is this build, taken at 01:25; the set before it
is `screenshots/rehearsal-before-design-pass/`. Seen in headless Chrome only. Before the
commit the working folder was built once more in a private copy: 18 pages, `astro check`
with no errors, and its 55 files are byte for byte the site in the offline copy below.

The offline copy of this build is
`~/workspace/HelpingHand-site-offline-2026-11-30-design-pass.zip`, made at 01:31: its site is
byte for byte the build that was checked (55 files), and served by its own `serve.py` seven
pages, the hand's model and the font all answer. The three zips of 2026-11-29 were left
beside it (`fluid-simulator`, `finger-curl`, which is the live site, and `vex-prices`).

**What the reviews found.** The skeleton was sound: one set of column edges, one nav, one
footer, one section spacing, one boxed label, one table, six type sizes. The drift was in
five places, and each became a rule, now written into [Theme](#theme):

1. Grey carried answers and not only captions: 53% of For teachers' words were grey, 43% of
   Classroom demo's, 36% of Lessons'. Now a sentence at body size is black (white on navy),
   and grey is for captions, sources, small secondary lines and "not yet".
2. Lime did about ten jobs. Now it marks a result and nothing else.
3. Buttons followed no rule: "Open Lesson 1" was filled on two pages and outlined on two,
   and 12 of 19 filled buttons that open a page carried an arrow. One rule now decides fill
   and arrow.
4. One fact was said two or three times inside a section. Each is now said once. No fact
   was dropped: some lines moved into the rows that open.
5. One-off numbers: the closing band built three ways, the status line written three ways,
   four sizes of numbered circle, three tints for one job. Each is one shared piece now.

**Measured before and after**, with the reviewers' own script, 1440 x 900:

| | Before | After |
|---|---|---|
| Words on the 16 pages (nav and footer apart) | 5,839 | 5,399 |
| Grey share of the words: For teachers | 53% | 4% |
| Classroom demo | 43% | 0% |
| Lessons | 36% | 20% (the three coming-soon summaries, grey on purpose) |
| The Kit | 28% | 22% |
| Lesson 1, Software | 25% | 1% |
| Homepage below the story | 24% | 0% |
| Team | 15% | 0% |
| Lime elements at rest, whole site | 18 | 12 |
| Colours on a page at rest that were neither a token nor a named mix | 4 | 1 (the grid line of the simulator's stage) |
| The Problem, height | 3,819 px | 3,619 px |
| The Kit, height | 4,571 px | 4,427 px |

**What changed, page by page.**

| Page | Change |
|---|---|
| Every page | The footer's "Request a kit" is outlined, so a page that ends on a closing band shows one filled button, not two. The footer's two lists start on the page's column line (15 and 8 px to the right). A link to a section lands with its label 48 px under the nav; before, the foot of the section above showed. An outlined button has a white fill, so it reads as a button on a grey panel |
| The Problem | The title band's two bars are drawn at their true share on a track (42% was drawn longer than the 51% below it), and both numbers are sky: white is kept for a number that is HelpingHand's. "In most classrooms": each panel is number, label, bar and source; the lines of small print moved into "All the figures" (21 rows, from 18), and LEGO's price is said once in the section, not three times. The comparison: each row's cost for one student is its own bold line ("About $38 each", "About $132 each"), because the first line compares a hand for four with a robot for one; where a price came from is said once, under the table. HelpingHand's name cell is white and its three value cells lime. The table's heading is its claim: "Three of the five options below hand the student a manual." The "Change one bar" drawing is navy line art like the drawing beside it. In the closing band the two buttons sit under the two points. In "How we compare" the key comes before the table, lime means only "made by the student", and "planned" is a dashed grey outline |
| The Kit | The four printed parts are a list under "The hand" and the section "What one hand is made of" is gone, since it described the same four parts. "What exists today" is two lists with a hairline between. In the cost table only the total is lime, the contingency row says what it is, and the paragraph beside it is three sentences, from six; that paragraph stays in view while the table scrolls. "Open Lesson 1" is filled with an arrow. The closing band is labelled "Talk to us", as on the other pages. The circuit's motor terminals are white and its power wire is the red the lesson calls red |
| For teachers | "In class": each part's minutes are their own line, the words are black, and the section has one button. The cost is said once. The answers under "Questions" and the notes under "What you need" are black |
| Lessons | The other parts in a lesson's sidebar are underlined links with their coloured numbers; before, they were grey and looked switched off |
| Lesson 1 | Overview: the sentence that repeated the three cards is gone, a card's small line is its minutes, and "Concepts" left the sidebar, where "New words" says the same. CAD: two sentences that described the page's own layout are gone, and "Sizes in millimeters." under five figures. Software: the notes that explain each line of the program are black. Materials show on the overview and the Hardware part only. "Start with CAD" at the overview's foot is on the right, where "Next" is on a part |
| Simulator | "What to notice" is an outlined box, so lime on the page is the right answer, the done dot, the handle and the load. "Step 1 of 7" is no longer shown (the numbered row says it); a screen reader still hears it. A disabled "Back" has the site's disabled look. The step's title is as bold as every other heading its size |
| Dashboards | Student: "Bookmarks" is gone (both its links are in the list beside it), "Practice" is one line and a filled button, and a part not started keeps its coloured number. Teacher: the key to the dots is hidden on a laptop, where every cell spells its state out. Links are underlined on both |
| Classroom demo | The two role descriptions are black |
| Team | What each person made is at body size in black, on its own line under the name. The closing band is the shared one |
| Homepage, below the story | "Try it now" is black. "See the kit" (in "The kit") and "Try the simulator" carry the arrow. The story, the hand, the words beside it, the progress finger and the first screen's buttons are untouched: at 13 scroll positions, once the hand has come to rest, no pixel of the story differs at 1440 or at 390 |

**New shared pieces**, all in `src/styles/global.css` unless named: `.status-line`,
`.section-tight`, `.split-lead`, `.ruled`, the tokens `--navy-raise`, `--navy-fill`,
`--wire-power` and `--wire-signal`, a disabled look for `.btn:disabled`, and the component
`ClosingBand.astro`. `ProcessRail` takes an optional `meta` line per step. They are described
under [Theme](#theme) and shown at `/styleguide/`.

**A bug found on the way, apart from the design work.** The simulator's Play sometimes moved
nothing: 6 of 60 presses in a headless test of `57b7681`, the button left on "Pause". When
the first frame's time was not later than the press, the loop stopped with Play still on.
One line of `src/scripts/sim/sim.ts` changed (the last line of `tick()`: `if (busy)` became
`if (busy || playing)`), and 0 of 120 presses stalled afterwards; Pause still stops it, and a
settled step asks for no frames. It is a commit of its own, so it can be taken back without
the design pass.

**Decided here, not by Lingbo.** The choices a visitor can see.

| Choice | Why | Not taken |
|---|---|---|
| The simulator's "What to notice" box is outlined, not lime | The theme has said since 2026-11-25 that a note is an outlined box, and beside a lime right answer the lime note read as a second answer | Leaving the one lime notice on the site |
| The Problem's 29% is sky, like 42% | Both are shortfalls. On the homepage a white number is HelpingHand's own | The poster's pair, one sky and one white |
| HelpingHand's name cell in the comparison is white | Lime is for a cell that holds a result; For teachers' table already did this | The whole row lime, name included |
| The cost for one student is a bold second line, not a fifth column | A fifth column changes the table Lingbo settled as four plain columns | The column (held, below) |
| The Kit loses the statement "The body is printed. The rest is bought." | It went with its section; the printed list and the cost table say it | Carrying the sentence over as the list's heading |
| "Besides the parts, a classroom needs…" sits under the cost table, in the right column | It is about what is bought beyond the table | Full width under the section |
| On For teachers the minutes read "About 55 minutes in Lesson 1" | The statement above speaks of every lesson, and 55 minutes is Lesson 1's | "About 55 minutes" |
| On Team each "made" line is on its own row under the name | Beside the address, Lingbo's line broke in two and made that row 28 px taller than the others | Leaving it beside the address |
| The wiring drawing keeps its colour key | Naming every wire on the drawing needs the boards moved | Redrawing it |
| "Concepts" stays in the sidebar of the three parts | Only the overview repeats it | Hardware only |
| The student dashboard keeps both ways into the simulator | Lingbo asked for each of them | Cutting "Practice" |
| The status words under the student's three parts stay grey | They are small secondary lines | Black |
| The footer's button is outlined on every page | One look for the footer | Removing it on pages with a closing band |
| Stat captions keep their tracking | At 0.06em two captions on the homepage wrap between 768 and 780 px wide | Matching the other small capitals |

**Held for Lingbo: nothing built.** Each changes something Lingbo chose or is the wording of
a claim.

1. The homepage's lime closing block, or the navy band every other page ends on. Both are
   drawn in `screenshots/design-pass/home/ending-lime-now-or-navy-band.png`. The lime block
   is 60% of all the lime on the site.
2. A fifth column, "Per student", in The Problem's comparison.
3. The simulator's "What to notice" out of the resting state: in 4 of 7 steps it answers
   the question printed under it. It would save about 115 px a step, which is most of what
   a step lacks to fit a 780 px-high window.
4. The 81% sentence out of The Problem's title band (already on Lingbo's list).
5. Home: "$920" as "About $920", and a fact in place of "Designed for guided first builds".
6. One sky for the CAD part's colour and the site's accent. They are 1.15 to 1 apart and
   sit on the same screens.
7. An arrow on the first screen's "See the kit", inside the story.
8. The dashboards' "Sample class" strip moved into the title band.
9. For teachers' breadcrumb, now that the page is a nav link.
10. One "Before class" in Lesson 1, not two (already on Lingbo's list).
11. On a phone the homepage's wordmark is 18 px, from 20, as on every inner page. It is in
    the nav above the story; one line of `index.html` puts it back.

**Not built, and why.** A statement for the two sections that have only a label (new
words); The Problem's title 42 px lower than other titles (it is centred on its stat block
on purpose).

**Seen and left.** `scripts/screenshots.mjs` takes each frame of the homepage's story 700 ms
after the scroll, while the hand is still catching up, so those frames differ from run to
run: `home-1440-02` to `-06` in the two rehearsal folders differ for that reason alone. It
also fails with "Chrome exited before it was ready" when `TMPDIR` is a long path. The
simulator opened by a link that names a step draws the focus box round the step's title.
The "How we compare" window's VEX cell still carries "Prices from search results".

**Not checked.** A real mouse, trackpad, phone or screen reader; hover states beyond the
few measured.

### 2026-11-29, midnight: the Simulator's stage is navy, and the page is drawn in the site's own colours

Lingbo: "can you improve the aesthetics of the simulator", then "make the color scheme of it
better too and matching with the rest of the website". The colour was put to Lingbo as three
rendered candidates beside the page as it was (`screenshots/sim-navy/the-three-candidates.png`):
a navy stage; the site's blues on the light panel; the hand's colours kept, with a better
finish. Lingbo chose the navy stage. Everything else here was decided without asking.

**What changed.** The steps, their words, their questions and how the page moves are as they
were. What the page looks like is not.

| Part | Before | Now |
|---|---|---|
| The stage | A pale grey panel | A navy panel with a hairline grid, as the site's bands and its stat panel are navy and the homepage's stage is ruled |
| The bars | The hand's own colours: three blues, an orange and a yellow | What the theme puts on navy. Bars that swing run from sky to white along the chain. A rod, which carries the motion, is an outline in sky. The frame is a soft blue-white, dotted as before. No orange or yellow |
| What is moved or watched | A dashed sky circle for the handle, an orange box for the lift's load | Lime, the site's highlight: the handle is a lime ring, the load a lime box |
| Pins | White with a navy edge; a navy disc where the frame holds one | Navy with a white edge; a white disc where the frame holds one |
| Readouts on the stage | A monospace face, black | Inter, the site's one typeface, white, with figures that keep their width |
| The finger's three angles (step 7) | Beside each pin, where they sat on a pin or a bar at some point of the travel | Three lines in the stage's top left corner: "knuckle 32°", "middle joint 50°", "tip 73°" |
| The 3D finger (step 7) | The hand's colours on pale grey | On the same navy, each link the colour its bar has in the drawing above, so the two read as one |
| The step buttons | Squares | Circles on a line, as the site's timeline is, the open one filled navy, a lime dot when answered. The theme keeps circles for numbered points |
| The sliders | A grey track | Navy up to the thumb |
| Play | A word | A play or pause mark beside the word |
| The answers | Outlined rows | A ring to the left of each, as a choice has; the right one's becomes the tick |
| The key under the stage | Small markers on white | Each marker on a chip of the stage's navy, as it looks on the stage, and never parted from its words by a line break |

The stage's colours are no longer the hand's. They are set in two places and described under
[Simulator](#simulator), "How it looks": the bars in `src/scripts/sim/steps.ts`, the pins,
handle, labels and grid in the page's styles. A change to the hand's colours no longer shows
in the simulator.

It is in the same four files as the review's fixes to the simulator (`hh-sim`'s, in the entry
below) and was built on top of them: `src/pages/lessons/simulator.astro`,
`src/scripts/sim/sim.ts`, `steps.ts` and `finger.ts`. `src/scripts/hand/view.ts` lost the
optional fourth number the thirty-ninth commit gave it, which nothing uses now.

**Checked.** In a build of the thirty-ninth commit with only those five files laid over it:
`astro check` no errors; the four test runs of the entry "later still" (71 results: the seven
links, drags with a real mouse, answers, Play, keys at once, reduced motion) with no script
error; the design skill's detector finds nothing. On navy, white is 11.8 to 1, the middle
bars 8.8, sky 6.7, the frame 5.5, lime 10.8, the 3D rods 3.7. A part of the finger that is
not lit is 1.8 to 1 on purpose: it is there to stand back. At 1440, 1024, 530 and 390 px wide
nothing scrolls sideways and each marker of the key stays with its words. `hh-sim` checked its
own items against the result and found them holding.

Pictures, in `screenshots/sim-navy/`: `before-and-after-step-3.png` (the whole page, the
thirty-ninth commit's beside this), `stages-1-to-6-1440.png`, `page-step-5-1440.png`,
`page-step-7-1440.png` (the finger with its 3D view), `page-step-5-390.png`,
`four-bar-into-six-bar.png`, and `the-three-candidates.png`.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The bars leave the hand's colours altogether | The hand's dark blues cannot be seen on navy, and "matching with the rest of the website" is navy, white, sky and lime | A navy stage with the hand's lighter colours only, which is neither one thing nor the other |
| A rod is an outline, a bar that swings is solid | Two kinds of bar need telling apart without a second hue | A second colour for rods |
| Lime for the handle and the load | It is the site's highlight, and those are the two things to find | A white ring, which is one more white thing on the stage |
| The 3D finger takes the stage's colours | Under a navy drawing in sky and white, a finger in the hand's blues and golds on grey read as a different thing | Leaving it in the hand's colours, as on The Kit |
| The finger's angles moved to a corner | Beside their pins they sat on a pin or a bar at some positions | Leaving them, or a rule that moves each one out of the way and makes it jump |
| Step buttons as circles on a line | The Lessons page already lists the same seven steps as numbered circles, and the theme keeps circles for numbered points | Keeping the squares |
| The lime "What to notice" box, the title and the text column are as they were | They are the site's shared pieces | Restyling them for this page alone |

**Not done.** Seen as pictures from headless Chrome only. The drawing on The Problem that links
here ("Change one bar") still wore the hand's colours on a light panel then; the design pass
of 2026-11-30 made it navy line art. It was committed with the review's fixes, in the same
files, as `57b7681`, and pushed just after midnight.

### 2026-11-29, overnight: a review of the whole site, and its fixes by seven sessions at once

Lingbo: "go through the SLDP website LZ-C5.2 branch and make an itemized to do to improve the
website as a designer and user". Three separate reviews (a designer's read of pictures of every
page, a live click-through as a teacher, a judge and a student, and measured checks of links,
contrast, keyboard, widths and loading) gave a list of 48 numbered items. Then: "run multiple
new claude agents in tmux to fix all these issues". Seven sessions were started in a tmux
session called `hh-fix`, each owning a set of files, so that no two edited the same file:
`hh-system` (shared styles, nav, footer, page frame), `hh-kit` (the 3D model frames, The Kit),
`hh-sim` (Simulator, Lessons page), `hh-pages` (The Problem, Team, dashboards, Classroom demo
page, 404), `hh-lesson` (Lesson 1's text and pictures), `hh-teach` (lesson page templates,
teacher notes, For teachers, Lesson 2's page) and `hh-home` (the homepage).

**Committed on `LZ-C5.2` at about midnight**, when Lingbo said "commit them to the branch
LZ-C5.2": one commit on top of `3dd1c7d`, "Fix the findings of the site review, and give the
simulator a navy stage" (the name is Claude's). It carries the Simulator's navy stage of the
entry above as well, because the simulator's four files hold both. Not pushed when written,
and not in `main`. It is 44 changed files and nine
kinds of new ones: `public/images/lesson-1/`, `public/images/posters/`,
`public/images/share.png`, `scripts/lesson-1-stills.mjs`, `scripts/share-card.html`,
`scripts/homepage-still.mjs`, and the components `CodeNotes`, `StepFigure` and `WiringDiagram`. With all of it the site builds (18 pages), `npm run check`
shows no errors, and no page on the judge's path has a script error or loads anything from
another site. `screenshots/rehearsal/` is this build; the set before it is
`screenshots/rehearsal-before-fix-pass/`, and each session's own before-and-after pictures are
in `screenshots/fix-pass/`. `screenshots/rehearsal/` was taken at 23:45, so its simulator
pages also show the navy stage another session built that night on a later order of Lingbo's
(its own entry); the simulator pictures in `screenshots/fix-pass/sim/` are from before that
restyle. The simulator's four files hold both pieces of work, so they can only be committed
together. No offline copy has been made of this build.

**The 48 items and what became of each.**

| # | Item | What was done |
|---|---|---|
| 1 | The 3D models took the mouse wheel, so the page stopped scrolling over them | Zoom is off on all eight models and the caption reads "Drag to turn." Six wheel ticks over a model now scroll the page 600 px; they scrolled it 0. |
| 2 | Simulator: "Next step" left the new step's title above the nav | On every step change the row of step numbers goes to 16 px under the nav and focus goes to the step's title. The header is 175 px, from 208. **A step still does not fit a 780 px-high window**: with the row under the nav the buttons end 82 to 323 px too low. |
| 3 | Simulator: the last step was a dead end | The last step ends on "Open Lesson 1" and a link to For teachers. |
| 4 | The Kit's main picture turned its back | The hand opens palm side, fingers up, turned 18°, at 82% of its frame's height, and does not turn by itself. The finger's frame is 595 x 248, and the finger fills 82% of its width. |
| 5 | "How we compare" window | The nine columns are named above the strip. The window's text takes the keys. Back closes it. The opener is a button. |
| 6 | The Lessons title broke mid-sentence | "Design it. Wire it." over "Program it." at every width. |
| 7 | "Read a lesson with its notes" landed where no notes showed | It lands on the notes (`#teacher-notes`), the heading 88 px from the top. |
| 8 | "Show the teacher notes" was offered to everyone, with no way back | The button reads "I am a teacher: show the notes". Open notes carry "Hide notes" and "Leave the teacher view". The nav changes at once. The line beside the button lists that page's own notes. |
| 9 | Rehearse the offline copy and the zoom | Lingbo's. Not done. |
| 10 | Nothing real is shown: a photo, four portraits | Owed by the team. Not done. |
| 11 | No one place said what exists today | A block at the top of The Kit: "Built" (four lines) and "Not yet" (four lines). |
| 12 | Nothing said how the finger is printed and assembled | Lesson 1's overview has "Before class: print and assemble"; For teachers has one line. Both say the files and a guide are not published yet. No print time: none is written down. |
| 13 | Lesson 1's Hardware part had no picture | A wiring drawing above the table (`WiringDiagram.astro`), with the table's own words as labels. |
| 14 | Lesson 1's CAD part had no sizes and no names | Under each of the five models, a side view with parts named and sizes in millimeters (`StepFigure.astro`), measured from the step models. Steps 3 and 4 mark with a dashed line where that step's model stops (188 mm and 244 mm along the finger), because a flat cut seen from the side looked like the picture's edge. A picture of the CAD tool is still owed. |
| 15 | The Problem's heading argued with its own table | "…and a LEGO kit for four costs over $500." Each row that states a group size gives a cost per student (HelpingHand about $38, LEGO about $132). HelpingHand's row says a 3D printer is not included. |
| 16 | "81% say they learned…" read as arguing against the problem | "Of the same students, 81% say they learned how math and science are used in the real world: more learn about it than do it." The source gives the 81% the same base as the 42% and 29%. |
| 17 | Two buttons on The Kit, one in Lesson 1 | "Two buttons give control by hand. Lesson 1 uses one." |
| 18 | For teachers used terms with no explanation | A few plain words on Arduino Mega, Arduino IDE, PLA and support material, hex keys, Tinkercad. |
| 19 | "A rough first version"; Lesson 2's page | The phrase is gone. Lesson 2's page is a title, one sentence, one "Coming soon" and a link back. |
| 20 | The Lessons list | The first fact is "Lesson 1: 130 minutes". The three coming lessons are one compact row each. No title was invented for Lessons 3 and 4. |
| 21 | Team was the thinnest page | One line per person on what they made, taken from this file. The roadmap is untouched. |
| 22 | The teacher dashboard's emphasis was upside down | No cell is lime. Four cells are tinted. A line above the table counts who is behind. |
| 23 | The homepage's first picture did not read as a hand | The closed hand opens by itself when the page loads: held 0.35 s, then 2.5 s. |
| 24 | Captions and pictures drifted apart | Captions now start at steps 0, 4000, 7300 and 9950 and fade over 250. **No new scene for the fourth caption**: it does not fit (see below). |
| 25 | Two down arrows; Back after a skip left the site | "Scroll to explore" has no arrow. The skip adds a history entry. |
| 26 | Three page endings | White runs under a closing band (84 px), so it stands clear of the footer. The homepage's lime block holds the hand's still. |
| 27 | "The kit" section on the homepage | The finger wears the hand's own colours, on pale grey. The strip reads "130 min". |
| 28 | Title bands | The hand's still is in The Kit's band. A still on navy has a 1 px soft-white outline. |
| 29 | The Kit listed the bought parts three times | One cost table with a "What it does" column. The "Bought" list is gone. |
| 30 | Heading colour | Every heading is navy, on the inner pages and under the homepage's story. |
| 31 | The boxed label was used for everything | Inside a sidebar, a panel or a row that opens, it is a plain small-capitals heading. Page sections keep the box. |
| 32 | Tables and lists did not line up | One table look. Two lists start their second column on the split's line. Three are left (see below). |
| 33 | Things that looked clickable and were not | The Problem's five circles are labels beside the parts. Objectives have plain markers. Concepts is one line. The role cards have the pointer. |
| 34 | Small slips | For teachers' three buttons are on one line. The nav no longer shifts. The 404 page has six links. |
| 35 | Simulator wording | Readouts carry "mm". Three steps have plain names on the Lessons page. One hint and three answers are rewritten. The sliders speak their value. |
| 36 | Measured misses | Teacher notes run 61 to 73 characters a line. The Hardware number chips are `#B35C1C` (4.70:1). The finger step's labels are 13 px. |
| 37 | Keyboard | The focus ring is white in The Problem's stat panels. Space opens "How we compare". Focus goes to the notes' heading. |
| 38 | Reduced motion | No model turns by itself under that preference, and the prompt is off everywhere. |
| 39 | Shared links showed no picture | Every page has a canonical link and `og:` and `twitter:` tags. `public/images/share.png` is the picture. |
| 40 | Loading | Each model has a still in its frame until it loads; The Kit fetches 1.34 MB before any scroll, from 2.8. The homepage shows a still of its first frame. The role check runs before a dashboard's content. |
| 41 | Phone | Footer in two columns with 44 px links; the menu closes on Escape. The homepage's hand fits the stage's width (352 x 232 from 232 x 153). The Problem shows two options and folds four. Lesson parts put Materials before the lesson. Code notes sit above their lines. The simulator's instruction is above its drawing. |
| 42 | Between 896 and 1023 px the homepage's type is larger than on a laptop | **Not done.** The compact type there makes the hand 2% to 7% smaller. Lingbo's call. |
| 43 | The addresses beside "Request a kit" | One line of the four addresses under the button, on The Kit and on For teachers. |
| 44 | One word per status | "Draft" on Lesson 1, "Sample class" on the dashboards, "First version" on the simulator, "planned" for "(WIP)" on The Problem. |
| 45 | For teachers in the nav | Five links; "Classroom demo" is a plain link, and nothing shifts when its label changes. |
| 46 | The poster's lines in sentence case | "Putting robotics within every student's grasp"; "Founded at NYU Tandon, 2026, as a semester-long design project."; The Problem opens "Popular robotics kits are costly enough to shut schools out, and many of them have students follow a manual." |
| 47 | The pale loose parts on the homepage | Removed. |
| 48 | The homepage's story was seven screens | `.motion-track` is 540svh, from 780: 4.5 screens of scrolling, from 6.9. Drawn at the same step, the hand is pixel for pixel what it was, at 261 steps. |

**Decided by Lingbo that night.**

- The new sessions start in `/home/lzhang/workspace` and nowhere else: "answer Yes i trust
  this folder only in /home/lzhang/workspace".
- Items 43 to 48 each change something Lingbo chose earlier. Asked about each, Lingbo chose
  all six. So these earlier decisions no longer hold: the nav of four links and a button;
  "Demo · subject to change" and "* (WIP)"; the poster's capitals and its paragraph on The
  Problem; the parts littered down the homepage; the story's length.
- Six scratch folders left in `/tmp` by sessions that had ended (3.3 GB) were deleted, after
  one session's picture was cut short by the limit there.

**Decided here, not by Lingbo.** The choices a visitor can see. Each session's full list is
in its own report to the coordinating session.

| Choice | Why | Not taken |
|---|---|---|
| The story's cut is even: the opening leaves the scroll, and everything else takes three quarters of the scrolling it took | One number, and no pose or size table is touched | Squeezing the holds more than the moves |
| The opening takes 2.5 s after a 0.35 s hold (`OPENING` in `index.html`) | Long enough to read as a hand opening | Shorter, or eased |
| "Build one finger." waits until the fingers close into one, so the first screen's words stay up over the hand being taken apart | The caption then sits over its own picture | Bringing it up earlier, over four fingers |
| A jump of more than 30% of the story (a link, the skip, Back) sets the story at once | Without it Back replayed the story backward in half a second | Leaving the lag to run |
| The finger in "The kit" stands on pale grey, not navy | On navy its deep blue first segment disappears | Keeping navy |
| The closing band is set off by white, not by a deeper footer | A deeper footer changes every page and still reads as one slab | The deeper footer |
| The last nav link sits at the right end of a reserved slot, and is lit on its own page | Nothing shifts when the label changes | Left-aligned; never lit |
| "Teacher notes" keeps its boxed label | It opens a section of the page | Plain |
| A still on navy gets a hairline outline, the same on The Kit and For teachers | The palm then has an edge | A grey tile, which is the loud box turned down on 2026-11-25 |
| "What exists today" sits straight under The Kit's title band, so the hand's model starts at 1,012 px, from about 570 | A judge reads it first | After "The hand" |
| The cost table has five columns at 1440 and is 702 px tall in its column, from about 410 | The new column needs the width | The narrow form, with the note under each name |
| The finger on The Kit still turns by itself | Item 4 named the hand only | Stopping it too |
| The simulator's unit is mm on all seven steps | Only the finger step is really in mm; one unit reads plainly | "units", or bare numbers |
| A step change scrolls the page even when the step row is in view | The item said every change | Only when the row is hidden |
| Per-student figures on Makeblock, Sphero and FIRST as well | Those rows state a group size | Only HelpingHand and LEGO |
| "Behind" on the teacher dashboard means not finished with the part due first | It names four students, one of whom has started nothing | Every "Not started" cell (18) |
| The four Team lines: "Wrote Lesson 1, Build a Finger." (Billy), "Built the homepage and its moving hand." (Golam), "Built the team's first finger simulator." (Clarence), "Designed the hand and built the rest of this site." (Lingbo) | Each is something this file records | "Drew the hand's circuit" for Clarence, which this file does not say |
| The 404 page drops Simulator | Six links fill two rows | Two columns, which still leaves one link alone |
| "Read a lesson with its notes" stays on the Software part | Its three notes are the ones For teachers promises | The overview or the CAD part |
| Opening the notes still makes the visitor a teacher across the site | The button now says so, and "Leave the teacher view" undoes it | Showing notes without setting the role |
| Lesson 2's one sentence still promises a gear train | It is the lesson's summary | The sentence about a second finger |
| The wiring drawing is a diagram, and says so: "A diagram, not a picture of the real boards." | Where a terminal sits on the real shield is not written down | Drawing the board from memory |
| "Drive bar" points at the long bar; "Block" names the brick part in step 2 | The lesson's text and The Kit's words | Leaving the block unnamed |
| The printed list adds: "The threaded rod the motor turns, and the block that rides on it, are not in the team's files yet." | The CAD notes say so; the list would otherwise look complete | Leaving them out silently |
| On a phone the code's notes move above their lines, and code lines are not wrapped | The item named the notes | Wrapping the three lines that still run past the box |

**For Lingbo to decide or supply.**

1. Item 42: compact type between 896 and 1023 px, at the price of a hand 2% to 7% smaller
   there. It is one number in `index.html`.
2. The fourth caption, "Try your own design.", still has no picture of a link being changed.
   A scene for it needs the finger solved with one bar at another length, a way to draw the
   changed bar, about a third of a screen more scrolling, new rows in `STAGE_BOX`, and two
   answers: by how much the bar changes, and whether a bar the CAD does not have may be shown.
3. Whether anything has been printed. The CAD notes say of Final v3: "Nothing is printed and
   no real part was measured." If a finger exists, one sentence goes first under "Built".
   Answered on 2026-11-30: Lingbo said "we have a physical prototype", and "A physical
   prototype." is that sentence.
4. The simulator: whether mm is right, and whether to give up height inside a step so that
   one fits a 780 px-high window.
5. The Kit: the cost table's height, and whether the finger should stop turning.
6. The Problem: the 81% sentence and its extra line; the rule for "behind" on the teacher
   dashboard.
7. Team: confirm the four lines with the team, Clarence's above all. Not needed since
   2026-11-30: Lingbo had the four lines removed.
8. Lesson 1: the names "Block" and "Drive bar"; one "Before class" or two (the new section
   and the teacher note both carry the heading); on a phone, wrap the three long code lines
   or let them scroll.
9. Three lists left unaligned (item 32): The Kit's "Printed" list, the lists inside a split's
   right column, and The Problem's "All the figures".
10. The share picture is new artwork: look at `public/images/share.png`.
11. Still owed: a photo of a printed part, four portraits, a screenshot of the CAD tool,
    Billy's photo of the wiring, the print time and screw list for one finger, the files for
    the threaded rod and its block, titles for Lessons 3 and 4.

**Out of date in this file**, to bring up to date once the points above are settled:
"Decisions" (the nav); "Theme" (the statement's colour, the closing band, "Status labels",
"Stills", and white on the Hardware orange, which is 4.498:1 and not 4.6:1); "Rules for every
prompt" rule 5 and "Words from the poster" (the old capitals and paragraph); "The hand on the
homepage" (the captions' shares of the scroll, "13,000 steps from top to bottom", "It does not
move until the page is scrolled", the litter, the three-colour finger); "Simulator" (the
"Demo" label, the new fields of a step); "Who owes what" (the wiring now has a drawing; the
photo is still owed). New scripts to mention: `scripts/lesson-1-stills.mjs` (after
`scripts/finger_steps.py`), and `scripts/model-stills.mjs`, which now makes the posters: after
any change to a model or its opening view, build, run it, and build again.
`scripts/share-card.html` is the source of `public/images/share.png`: its header gives the
window size and the Chrome command that makes the picture from it, byte for byte.
`scripts/homepage-still.mjs` draws the homepage's first frame and rewrites the one
`<img class="hand-still">` tag in `index.html`: run it after any change to the hand, its
colours or its first view.
`scripts/check-homepage.mjs` now fails the build if the story's numbers stop agreeing, so it
must be committed together with `index.html`.

**Not checked.** A real mouse, trackpad, phone or screen reader: everything was seen in
headless Chrome. Nobody has scrolled the shorter story by hand; its opening's pace and its
new speed are the two things most worth one look on the demo laptop.

### 2026-11-29, later still: the Simulator moves fluidly

Lingbo: "the simulator is still overall clunky so change it such that all the animations and
usage of it is more fluid". No question was asked back: what was clunky was looked for in the
page's own script, where every change happened in one frame. Nine things were found and all
nine changed. The steps, their words, their drawings and their questions are as they were.

| What was clunky | Now |
|---|---|
| A press anywhere on the stage threw the machine to the pointer in one frame | The machine glides to the pointer in about a quarter of a second and then follows it exactly, so the handle stays under the pointer |
| Letting go stopped it dead | Let go while still moving and it carries on and slows. A crank spins on, for most of a turn after the fastest flick. A part with two ends goes on for up to four tenths of its travel and stops at its end. Let go at rest and it stays |
| Play started and stopped at full speed, and after a pause it set off again from one side | Play eases in and eases out, and after a pause it goes on the way it was going |
| The slider under the stage moved in notches, so its thumb ticked under Play | The thumb glides. A click on the slider's track glides the machine there. The slider of "the one thing to change" is the same |
| "Four-bar" and "Six-bar", and the finger's four views, swapped in one frame, and the text below them jumped by two lines | The six-bar grows out of the four-bar in about half a second. One view of the finger fades into the next, in the drawing and in the 3D finger under it. Room is kept for the longest sentence under the buttons, so nothing below moves |
| A new step replaced the old one in one frame, and "Next step" left the reader at the foot of the new step | The words and the machine come in with a short fade (0.22 s), a machine seen for the first time glides into place, which shows what moves, and the page scrolls back up to the step buttons |
| A right or a wrong answer changed colour in one frame | The right answer fills and its tick comes in, a wrong one shakes its head once, the sentence under them fades in, and the lime corner comes in on the step's button |
| The handle did nothing until it was dragged | It grows a little while the pointer is over the stage, and presses in and fills while it is held |
| Every pointer event rebuilt the whole drawing, several times a frame | One loop draws once a frame, into elements that are kept and moved. Drawing a frame takes 0.02 to 0.07 ms, 0.4 with the 3D finger |

**From the keyboard nothing is eased.** An arrow key on a slider, or Enter on a step button
or a choice, changes things at once: a key is pressed many times in a row, and waiting for
each press is what feels slow. The sliders' keys are the page's own now: an arrow moves a
fiftieth of the slider, Page Up and Page Down a tenth, Home and End go to the ends.

**With "reduce motion" set** there is no glide, no coasting and no movement on a fade:
everything is at once, as it was, and the answers still change colour.

**How it is built.** No library. A step has a place it is asked to be and a lag behind that
place, and a spring with no bounce brings the lag to nothing: a quarter of a second to catch
up with a jump, half a second for a change worth watching. A drag does not go into the lag,
which is why the handle does not trail the pointer. It is written up under
[Simulator](#simulator), "How it moves", and at the top of `src/scripts/sim/sim.ts`. Five
files changed: `sim.ts` (rewritten), `steps.ts` and `finger.ts` (a step with buttons is told
how much of each choice is showing), `src/scripts/hand/view.ts` (a part of the 3D finger can
be coloured part way) and the page's styles in `src/pages/lessons/simulator.astro`.

**Checked.** On the built site in headless Chrome with a real mouse, the page asked frame by
frame what it was drawing. A press 28° away from the handle: the lift goes there over about
0.3 s, a few degrees a frame, where it was all 28° in one. In a drag, what is drawn is
what the pointer asks for. A flick coasts and stops; a slow release does not coast. Play: the
first frames move 0.04° and the speed builds; a pause slows over 0.3 s. "Six-bar": its share
goes from 0 to 1 over 0.6 s, and a second click half way turns it round with no jump. The
finger's "The push" to "Second loop" fades straight from one to the other, without lighting
the first loop on the way. From the keyboard and with "reduce motion" each of these is one
frame. Under Play the frames come every 16.7 ms, as they did before the change. The earlier
walk through all seven steps (links, drags, answers, "All seven answered.", the other pages)
gives what it gave. 71 results in four runs, no script error; no sideways scroll at 1280,
1024, 390 and 360 px wide. At rest the seven steps were photographed from this build and from
the thirty-eighth commit's: the pictures are the same but for a few pixels of the handle's
dashed ring. `astro check`: no errors.

To see it, in `screenshots/sim-fluid/`: **`simulator-before.gif` and `simulator-after.gif`**,
ten seconds each of the same mouse doing the same things on the thirty-seventh commit's
simulator and on this one (a press away from the handle, a drag, a flick, "Six-bar", Play,
Pause, step 6; the red dot is the pointer). `press-away-before.png` and
`press-away-after.png`: five frames round that first press. `four-bar-into-six-bar.png`: six
frames of one growing into the other.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| What "clunky" covers | No list was given, and the script had one cause for all of it: nothing took more than a frame | Asking which part, the evening before the last day |
| A drag is exact; only a jump is eased | The handle has to stay under the pointer. A spring on the drag itself trails it by about 15 px | Springing everything |
| No bounce | A machine that swings past where it was put, or a lift that overshoots its top, reads as wrong | A small bounce, which is livelier |
| It coasts when let go while moving | It is the difference between a release and a stop. The crank is the one that shows it | Stopping dead, which is truer to a stiff linkage |
| Keys are not eased | See above | Easing them like the pointer |
| A machine glides into place the first time its step opens | It shows which part moves before anything is read. Once a step, not every visit | Nothing; or a hint that keeps pulsing |
| A new step scrolls the page back to the step buttons | The reader starts each step at its top | Moving "Back" and "Next step" to a place that does not move, which changes the page's layout |
| No animation library | The spring is ten lines, and the page loads nothing it did not before | Anime.js, which The Problem uses |
| The stage still takes every touch on a phone | The phone pass waits until after Dec 1 | Letting a finger scroll the page past the stage |

**Not done.** It was judged from numbers, frames and the two clips, in headless Chrome. Nobody
has felt it by hand in a real browser, and feel is the whole of this change: the lengths (a
quarter and a half second) and how far it coasts are the two things to say if they are off.
Not tried with a trackpad or on a phone. It is the thirty-ninth commit, on `LZ-C5.2` only:
it is not in `main`.

### 2026-11-29, late that night: the small finger under the homepage's words is built as the story goes, and curls at the end

Lingbo: "at the end of the finger animation on the first page make it curl down and instead of
having the outline of the finger at the beggining make it transparent so as you scroll you
can see the full finger so if its not highlighted you cant see it at all". Read as the small
finger that shows the story's progress under the words. No question was asked back.

**What changed.** Two things, both in the row under the story's words on Home.

| | Before | Now |
|---|---|---|
| A part the story has not reached | Drawn pale (navy at 20%), so the whole finger showed as an outline from the first screen | Not drawn at all. A part appears, in its colour, when its caption begins (it fades in over 320 ms) |
| The first screen | The housing navy, the three segments pale | The housing alone |
| "Build one finger." / "See what moves." / "Try your own design." | One more part coloured at each | One more part appears at each. At the last caption the finger is whole |
| After the last caption | Nothing more | The finger curls down, between steps 10,350 and 11,300 of the story's 13,000. It is fully curled as the hand beside it comes apart, and stays curled until the row fades out |
| Which way up it is drawn | Palm side up | Palm side down: the mirror image, top to bottom, of what it was. The same size, 200 x 32 px while straight |

The curl is the CAD's own. The page already holds, for the hand, a table of where each link
of a finger is at each point of the drive's travel, and a function, `link()`, that reads it.
The small finger is now moved by the same function from the same table, over the whole
travel: the carriage slides 17.8 mm, the first segment turns 72.4°, and the two bars, the
middle segment and the fingertip follow as they do on the hand. It follows the scroll, so
scrolling back uncurls it and then takes the parts away again.

It is drawn palm side down because the CAD's finger curls toward the palm. In the earlier
drawing the palm side was up, where the caption is.

**How it is made.** `scripts/finger_outline.py` now traces each of the finger's eight parts
on its own (it traced four groups), because every part turns about its own pin. The eight
outlines sit in the same four groups, one for each caption, and each part that moves carries
the name of its row in the table (`data-link`). The outlines are written in the finger's own
millimetres, so the page hands a part its turn and its shift as the table gives them. The
drawing is 3,518 characters of path (it was 3,236). In `index.html`: the drawing, two style
rules (a part is hidden until lit), and a short block in the hand script's `render()` with
the two steps the curl runs between (`CURLS`). Nothing else on the page was changed.

**Sizes.** The drawing's box, and so the row, the arrow and everything round them, is the
straight finger's, as before. The curled finger hangs below the row: 65 px below it at its
deepest, part way through the curl, and 58 px below it at the end. That space is empty at
the last caption at every size tried. On a 390 x 844 phone the curled finger ends at least
119 px above the bottom of the screen.

**Checked.** In headless Chrome, from the working folder and again from the offline copy.
At 1440 x 900, 1280 x 720, 1024 x 768 and 390 x 844: no script error, the parts appear one
at a time (1, 2, 3 and 4 of them at the four captions), and the curled finger touches
neither the caption, the arrow nor the edge of the stage. Against the page as committed, at
five steps of the story at 1440 x 900, the only pixels that differ are the small finger's
own: the hand is drawn where and as large as it was. The reduced-motion page, which has no
such row, is pixel for pixel what it was at 1440 and at 390. `scripts/finger_outline.py`
run twice gives the same drawing and `--check` passes. The homepage's scripts parse
(`scripts/check-homepage.mjs`), and a full build in a private copy of the folder gave 18
pages and 41 files, of which only `index.html` differs from the build before it.

Pictures, in `screenshots/progress-finger/`: `finger-builds-and-curls-1440.png` (the words
and the row at eight steps, twice their size: the four captions, then the curl),
`before-and-now-1440.png` (the page as committed above, this change below, at five steps),
`progress-finger-enlarged.png` (the finger four times its size, before and now, on the first
screen, at the last caption and at the end), `phone-390.png`, `first-screen-1440.png` and
`story-1440.png` (21 steps of the story).

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| "The finger animation on the first page" is the small finger under the words | It is the one with an outline at the beginning and parts that light. The large finger in the third scene already curls | Changing the large finger |
| The drawing is turned palm side down | "Curl down", and the real finger only curls toward its palm. Curling up would also run into the caption | Bending the earlier drawing downward, away from its palm: a motion the hand does not have |
| The curl is the CAD's, all eight parts | The table is already in the page, so the small finger cannot move differently from the hand beside it | Three hinges turned by hand, with the bars stuck to their segments |
| It curls all the way | It is the hand's own full curl | A part curl that stays nearer the row |
| The curl follows the scroll, from step 10,350 to 11,300 | Everything else in the row follows the scroll. It starts once the last caption and the fingertip are fully there, and ends as the hand comes apart | A curl that plays by itself once the fingertip appears |
| The housing is there from the first screen | The first caption is showing, so its part is lit. Without it the row would be an arrow alone | Nothing drawn until "Build one finger." |
| The arrow stays where it was | It was not asked for. On the first screen it now stands 95 px to the right of the housing, where the fingertip will end | Keeping the arrow against the end of whatever part of the finger is showing |
| A part fades in, in place | It is what the change of colour did before, in the same 320 ms | A part that slides or grows in |
| Four colours, one for each caption, as before | It was not asked for | Each of the eight parts in its own colour on the hand, which would show the bars working as it curls |

**Not done.** Seen as frames from headless Chrome only: nobody has scrolled it by hand in a
real browser. It is the thirty-eighth commit and went into `main` with pull request 9 the
same night. Another session was changing the Simulator in the same folder at the time, in
files of its own: that work is in neither.

### 2026-11-29, the same evening: the simulator's new step 5, a parallelogram lift

Lingbo: "for the simutor page: the four bar and six bar dont make much sense as you cant
see the use. So therefore after the original introduction of both add in one after where the
four bar and six bar are forced to be made out of parallelograms and demonstrate its usage in
linear movement". No question was asked back.

**What changed.** The Simulator has seven steps. The new one is step 5, "A parallelogram
lift". It comes after "A four-bar" (step 3) and "A six-bar" (step 4), which are as they
were. "A double reverse four-bar" is now step 6 and the finger of the hand is step 7.

| Step 5 | |
|---|---|
| The drawing | An upright tower with two pins (the frame), arms out to its right, an end bar with a platform on it, and a box on the platform. Opposite bars are the same length, so every loop is a parallelogram |
| What the student moves | The platform: by dragging it, with the slider, or with Play. The arms turn through 50°, from 18° below level to 32° above |
| The one thing to change | Two buttons, "Four-bar" and "Six-bar". The four-bar is the tower, two arms and the end bar. The six-bar has an upper arm twice as long, an upright between the two arms, a top arm and the end bar: two parallelograms that share two bars. A sentence under the buttons counts the bars |
| What the stage says | "arms turned 22°" in its top left corner. Beside the platform, how far it has risen ("62 up") and "tilt 0°". A dashed line along the platform's path |
| What to notice | "The arms turn, but the platform never tilts. The six-bar carries it twice as far for the same turn." |
| The question | For the same turn of the arms, how far the six-bar lifts the platform next to the four-bar. Twice as far: 277 against 138 at the top |

The use it shows is the one in its second paragraph: "That is a robot's lift arm: it carries
a load up without tipping it."

What changed with it:

| Where | What |
|---|---|
| Step 6, "A double reverse four-bar" | Its first paragraph. It was "Make a four-bar whose opposite bars are the same length. It is a parallelogram, and it stays one however it moves, so the bar at its end never tilts." Step 5 now says that, so it is "The lift in the last step keeps its platform level, but swings it out along an arc as it rises.", and the second paragraph begins "Stack a second parallelogram on top that folds the opposite way, and the two swings cancel." Its drawing, its question and what to notice are as they were |
| The word "six" | "Seven" in seven places: the Simulator page's line under its title and its description, the Lessons page ("Seven steps, from a see-saw to the finger."), For teachers, the student dashboard twice, and Home's simulator card (one word of `index.html`). The Lessons page's list of the steps and its "7 steps, no kit needed" come from the list of steps and changed by themselves |
| `src/scripts/sim/sim.ts` | The number of steps is no longer written into it. It had "All six answered.", the finger as step number 5 in six places, and `#step-1` to `#step-6` as the only links it knew. All of it now follows the list in `steps.ts` |
| The step buttons on a phone | Seven did not fit one row at 390 px wide: the seventh sat alone on a second row. On a phone they now share one row, 44 px each at 390 wide, 41 at 360 and 35 at 320. On a laptop nothing changed |

Links to a step by its number still land where they did: the new step is after step 4, and
the only such link on the site is Lesson 1's "Change it", to step 3.

**"Linear movement".** A four-bar or a six-bar made of parallelograms does not carry its end
bar along a straight line. It keeps the end bar upright and carries it round a circle. So
step 5 shows what it does do, a lift that stays level, with the path drawn as the arc it is,
and step 6 then says what makes the line straight: a second parallelogram that folds the
other way, so the two swings cancel. Steps 5 and 6 together are the answer to "its usage in
linear movement".

**Checked.** On the built site in headless Chrome, with a real mouse for the drags. The seven
links `#step-1` to `#step-7` each open their step, and a link to a step that does not exist
opens step 1. On step 5: the platform follows a drag in both linkages and stops at the two
ends; the same turn gives 138 up on the four-bar and 277 on the six-bar; a wrong answer
and then the right one are marked; Play runs and stops. All seven answered gives "All seven
answered." No script error. No sideways scroll at 1440, 1280, 1024, 480, 390, 360 and 320 px
wide, and no label leaves the stage or sits on a bar at the bottom, the middle or the top of
the travel, at 1440 and at 390. `astro check`: no errors.

Pictures, in `screenshots/sim-lift/`: `lift-six-positions-1440.png` (the stage with the
four-bar above and the six-bar below, each at the bottom, part way and the top),
`step-5-four-bar-1440.png` and `step-5-six-bar-1440.png` (the whole page),
`step-5-four-bar-390.png` and `step-5-six-bar-390.png` (on a phone),
`step-4-before-it-1440.png` and `step-6-new-words-1440.png` (the steps on either side), and
`lessons-page-simulator-section-1440.png` (the Lessons page's list of the seven).

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| One new step with two buttons | "add in one after": one step, after both. The buttons keep the tower and the first arms where they are, so the six-bar is seen growing out of the four-bar | Two steps, one after the four-bar and one after the six-bar |
| The six-bar is the lift a robotics team calls a six-bar: the four-bar with its upper arm doubled and a second parallelogram past the first | It has six bars and one way to move, its two loops share bars as step 4's do, and its use is the four-bar's with twice the reach | Step 4's own six-bar with its lengths made equal. Its three bars then swing together like the rods on a train's wheels, level, with nothing to carry |
| "Linear movement" is a level lift along an arc, and the straight line is left to step 6 | It is what the linkage does. The paragraph above says why | A drawing that moves its platform in a straight line, which a parallelogram four-bar cannot do |
| A box on a platform | The complaint was that the use could not be seen. A load that stays upright is the use | The bare linkage with its angles |
| Step 6's first paragraph was rewritten | It introduced the parallelogram as new, which step 5 has just done | Leaving it, and saying the same thing twice |
| The arms' angle is written in the stage's top left corner | On a phone's stage a label anywhere near the arms is crossed by a bar at some position. It was tried under the lower arm and under the tower first | A label that travels with the arm |
| The four-bar fills the left half of the stage | The stage is sized for the six-bar's reach, and both are drawn at one scale so the reach can be compared | Each linkage drawn to fill the stage, which hides that one reaches twice as far |
| The comparison on The Problem was not touched | It was not asked for. Of its 49 concepts HelpingHand has no rating for number 25, "Arms and lifting mechanisms", and this step would now be the evidence for one | Rating it "Explained" in `src/data/ratings.ts`, which changes a number on The Problem |

**Not done.** Seen as frames from headless Chrome only: nobody has dragged it by hand in a
real browser. Its words and its question are Claude's, and nobody on the team has read them.
It is the thirty-seventh commit: it was left out of pull request 8 and went into `main`
with pull request 9.

### 2026-11-29, after that: the "Student dashboard" is called "Dashboard"

Lingbo: "rename "student dashboard" to just "dashboard"". Three places on the site showed
that name, and all three changed:

| Where | Before | Now |
|---|---|---|
| The nav's button, once a visitor is in the classroom demo as a student (on every page; Home has its own copy of the line) | "Student dashboard" | "Dashboard" |
| The browser tab on that page | "Student dashboard · HelpingHand" | "Dashboard · HelpingHand" |
| The hint on the classroom demo's front door, when a visitor is sent there by that page | "Pick the student role to open the student dashboard." | "Pick the student role to open the dashboard." |

The files are `src/components/Nav.astro`, `index.html`, `src/pages/dashboard/student.astro`
and `src/pages/signin.astro`, one line each. Built in a private copy, no built file says
"Student dashboard" any more, and the two dashboards were photographed at 1440 and 390 px:
a student's nav button says "Dashboard", a teacher's still says "Teacher dashboard".

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The teacher's stays "Teacher dashboard" | It was not asked for, and two pages both called "Dashboard" could not be told apart in the nav | Renaming both |
| The page's address stays `/dashboard/student/` | A name was asked for; a new address would break every link to the page | `/dashboard/` |
| This file still says "the student dashboard" where it tells the two pages apart | It is a description there, not the page's name | Rewording twenty passages of the record |

Not changed: `HOW-TO-OPEN.txt` in the older offline copy, `vex-prices.zip`, still lists
"student dashboard" in the demo path; the copies made since say "Dashboard". It is the thirty-sixth commit and went into `main` with pull request 8 the same
night.

### 2026-11-29, after the merge: the small finger under the homepage's words traced from the CAD

Lingbo: "make the finger in the design for the home page look more like the outline of the
CAD of our finger". Read as the small finger that shows the story's progress under the
words (the entry "2026-11-29, last that night" below), which was drawn by hand as a box and
three rounded bars. No question was asked back.

**What changed.** The drawing is now the side outline of the CAD's own finger: the middle
finger of Final v3, straight, seen from the little finger's side. It is 291 mm long and
45 mm tall and is shown 200 x 32 px (the hand-drawn one was 152 x 19). It is still four
parts, one for each caption, lit in the same colours when its caption begins:

| Part | What of the CAD it is |
|---|---|
| The housing (navy) | The module, with the carriage and the link that stand on it. The long slot in its side and its screw holes are the CAD's |
| First (the hand's first blue) | The first segment and its bar (P and Q) |
| Middle (the second blue) | The middle segment and its bar (S and R) |
| Tip (sky) | The fingertip (T) |

The pin holes are real ones now, so the three white dots that stood for pins are gone. The
parts not yet reached are a little darker than before (navy at 20%, it was 15%), because
the bars are thin. Where the row sits, the arrow beside it, and everything else on the
page are as in the entry below.

**How it is made.** By a script, not by hand: `scripts/finger_outline.py`, new. It reads
the hand that `scripts/hand_motion.py` wrote into `index.html` (the page's own triangles
and its tables of where each link is), places the middle finger's links as the page does
with the finger straight, looks at them from the side, fills every triangle of a part
group into a picture at 8 pixels to the millimetre, follows the picture's edges into
closed outlines, and thins each outline until it strays no more than 0.3 mm. Holes smaller
than 6 mm2 are filled. It writes the four outlines between two `FINGER-OUTLINE` markers in
`index.html`, 3,236 characters of path in all. It needs Pillow and nothing else (no CAD,
no browser), takes a few seconds, and `--check` says whether the page already holds what
it would write. Run it after `hand_motion.py` whenever the CAD's finger changes: it is
now in the list under "When the CAD changes".

**Checked.** The script run twice gives the same drawing, and `--check` passes. No script
error at 1440 x 900, 1280 x 720, 1024 x 768 and on a phone (390 x 844). The row is still
20 to 23 px under the caption on a laptop and 12 to 15 on a phone. The hand is drawn where
and as large as it was (four steps compared, filmed twice). The reduced-motion page, which
has no such row, is pixel for pixel what it was.

Pictures, in `screenshots/progress-finger/`, taken again: `progress-finger-enlarged.png`
(the hand-drawn finger above, the CAD's below, both four times their size with all four
parts lit), `words-column-before-and-now.png`, `first-screen-1440.png` and
`story-1440.png`.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| "The finger in the design" is the progress finger under the words | It is the one finger on the homepage that was drawn and not the CAD: the two 3D ones already are the CAD | Changing the 3D finger beside "The kit" |
| The outline is traced by a script from the data in the page | It cannot drift from the hand beside it, and a new CAD needs one command, not a redrawing | Paths drawn or pasted by hand |
| The finger is straight | It is the lowest and longest the finger gets, so it fits a row under the words; and the story shows it straight first | A slightly curled finger, which reads more as a finger and is half as tall again |
| Each bar goes with the segment before it | Four captions need four parts, and the finger has eight; the bar is what moves its segment's neighbour | Lighting all eight parts one by one |
| The parts are filled shapes | A part has to look reached or not reached at 32 px tall | Lines only, which is closer to "outline" and too faint at this size |
| It is shown 200 px wide | The CAD's outline has finer parts than the hand-drawn one had: the slot in the housing and the thin bars need the room | Keeping the old 152 px |

**Not done.** Seen as frames from headless Chrome only. It was made after the merge of
pull request 7, is the thirty-fifth commit, and went into `main` with pull request 8.

### 2026-11-29, after the last push: VEX's price, who its kit is for and the cost to go further

Lingbo: "you go over the to be confirmed and do the researcha nd confirm it to me", and,
after the report, "implement this into the website". Committed and pushed later that night
as the thirty-fourth commit, when Lingbo said to, and merged into `main` with it.

**What changed**, all in VEX's row of The Problem's comparison:

| Cell | Before | Now | Where it comes from |
|---|---|---|---|
| Cost | To be confirmed | **$1,284.99**. "For one team. Price from search results, 29 Nov 2026." | Three web searches on 2026-11-29 gave it as the price on VEX's US store page for the V5 Competition Starter Kit (part 276-7030). An index site, hchq.com, has the same figure, dated 18 Aug 2026. Not read on VEX's page. |
| Ages | To be confirmed | **Middle school and up**. "Through college. VEX gives no age." | VEX Library, "Selecting a V5 Robot Kit", last updated 11 May 2026 and opened on the build machine: "the V5 Competition kits are specifically designed to help middle school, high school, and college robotics teams be competitive". No age or grade is printed for the kit. |
| Cost to go further, in "How we compare" | To be confirmed | **From $18.99**. "A winch and pulley kit. The next whole kit up, the Competition Super Kit, is $2,149.99. Prices from search results, 29 Nov 2026." | Search results for VEX's store pages: the Winch and Pulley Kit (part 276-1546) and the Competition Super Kit (part 276-7040; hchq.com has $2,149.99 too). Not read on VEX's pages. |

In "How we compare" the rule about "To be confirmed" became "VEX's prices are the one
exception", which says where the three prices came from and that nobody on the team has read
them on VEX's pages. The line under the table gained "VEX's price is from search results on
29 Nov."

**Why the prices are not first-hand.** `www.vexrobotics.com` answers 403 to the build
machine's tools, and this session was not permitted to read an archived copy of the page.
The competition organiser's help pages, where search results put "grades 6 to 12", answered
403 as well, so that range is not on the page.

**Checked.** Built from a clean copy of the thirty-third commit with the two changed files
laid over it: `npm run build` (18 pages) and the type check (no errors). The built page has
no "To be confirmed" left. The row was looked at in pictures at 1440 and 390 px, and the
window at both: `screenshots/vex-prices/`. The three `problem-*` pictures in
`screenshots/rehearsal/` were taken again, and the offline copy rebuilt: see
[the offline copy](#on-the-build-machine).

**Decided here, not by Lingbo.**

- **"From $18.99" leads the cost to go further, with $2,149.99 beside it.** The report
  Lingbo approved gave $2,149.99, the next kit up. The window's own rule for that column is
  "the maker's cheapest official add-on that gives the student something new to build", and
  VEX sells small add-on kits; the Winch and Pulley Kit is the cheapest one the search found
  on VEX's store. Not taken: $2,149.99 alone, which is unfair to VEX by the page's own rule
  and which a judge who knows VEX would catch. It says "From" because nobody has checked
  that no add-on is cheaper.
- **The page says where the prices came from**, in each cell, under the table and in the
  window. Not taken: showing them as read on VEX's page, which they were not.
- **"Middle school and up", not an age.** VEX's sentence names teams, not ages. Not taken:
  "Grades 6–12", the organiser's range for the competition, which could not be opened.
- **The `tbc` flag and its grey style stay in the code**, unused, for the next cell nobody
  can read.
- **A new zip beside the others**, not in place of one. The others were deleted later that
  night, when Lingbo said to keep one.

**Not done.** Nobody has read the three prices on VEX's own pages: it is under
[Who owes what](#who-owes-what). Seen in headless Chrome only.

### 2026-11-29, last that night: the story's progress as a small finger under the words, and "Skip animation" as a bare arrow

Lingbo: "for the skip animation button maek it more discrete and lowkey by makign it just
an arrow with no skip annimation text and no outline just an arrow; make the lines demoing
the progress more itneresting by making it finger themeed and overall closer to the text
so its more structured and not weirdly formatted". No question was asked back: the three
things asked for are plain, and how each was drawn is in "Decided here" below.

**What was odd, measured** (1440 x 900 window). The dashes and the link were laid out under
the tallest caption, the first screen's, which is 374 px tall. Since the words became a
compact column the other three captions are 137 px tall, so through most of the story the
dashes sat 263 px below the text they belong to, alone in the middle of the column.

**What changed.**

| What | Before | Now |
|---|---|---|
| "Skip animation" | An outlined box with the words and an arrow, 142 x 32 px | An arrow alone, 18 px: no words, no box, navy at 60% until the pointer or the keyboard is on it. Its name is still in the markup, for a screen reader and as a tooltip. The place to click is still 32 px square |
| The progress | Four 32 px dashes, each turned navy when its caption began | One finger of the hand drawn small from its side, 152 x 19 px: the housing and the three segments, with a pin at each joint. A part for each caption, and each takes its own colour on the hand when its caption begins: navy, then the three blues out to the fingertip's sky |
| Where the two sit | 28 px under the first screen's buttons, 263 px under the other three captions | 20 to 23 px under whichever caption is showing (12 to 15 px on a phone), the arrow beside the fingertip |
| "Scroll to explore" | 14 px under the dashes | 6 px under the finger |

**How it is built.** The row is still laid out under the tallest caption. The hand script
measures how tall each caption stands (`TALL`) and sets `--bar-lift`, which lifts the row
by what a shorter caption leaves under itself. It moves only while no words are in its
way: up to a shorter caption while that one fades in, after the taller one has gone. A
caption sinks 24 px as it fades and rises as it comes, and the row sinks and rises with
it, so the gap holds through a change of caption. The finger is an inline drawing of four
shapes and three pins; the script gives each shape its colour from the hand's own table
(`SCHEME`: palm, P, S, T), so the small finger and the hand cannot drift apart. The words,
the hand and the story's moves were not touched.

**Checked.** No script error at 1440 x 900, 1280 x 720, 1024 x 768, 1920 x 1080, 900 x 760
and on a phone (390 x 844). The row is 20 to 23 px under the caption at the laptop sizes
and 12 to 15 px on the phone, at every caption. Through the three changes of caption,
filmed at 25 steps at three sizes, visible words and the row never come closer than that.
On a laptop the hand is drawn exactly where and as large as it was (three steps compared).
On a phone it stands 5 px lower: the words' block under it is 10 px shorter. The
reduced-motion page, which has no such row, is pixel for pixel what it was.

Pictures are in `screenshots/progress-finger/`: `words-column-before-and-now.png` (the
words' column on the first screen and at "Build one finger", before above and now below),
`progress-finger-enlarged.png` (the finger with all four parts lit, four times its size),
`first-screen-1440.png`, and `story-1440.png`, 21 steps of the story.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The row follows the caption | It is the one way to bring it "closer to the text" that moves only the row: the words stay where they were | The captions set on one line at the foot of the column, or the row put above the heading: both move the words |
| The finger lies straight and its parts switch on | "More structured": a row whose shape does not change | A finger that curls as the story goes, which is livelier and changes the row's height |
| The parts take the hand's colours | The small finger then reads as the one beside it, and the last part to light is the fingertip's sky | All four in navy |
| The arrow is the plain down arrow it was, without its words | "Just an arrow" | A double arrow or an arrow to a line, which say "skip" more plainly and "just an arrow" less |
| The arrow stands beside the fingertip, on a phone too (there it stood at the right edge) | Finger and arrow read as one small thing under the text | The arrow at the far end of the column |
| The first screen's gap went from 28 px to 20 | "Closer to the text", and one gap for all four captions | Keeping 28 px |

**Not done.** Seen as frames from headless Chrome only. What the arrow looks like under
the pointer and with the keyboard on it (full navy, and the page's usual outline) is in
the stylesheet and was not filmed. If the finger reads too small, its size is one number,
the width of `.story-steps`.

### 2026-11-29, later that night: "Test your code" and its Arduino sketch taken off the site

Lingbo: "remove all mentions of the dashboard for the arduino interface thing and the
arduino code". Nothing was asked back. It was read as the student dashboard's "Test your
code" page, which drove the hand's Arduino from the browser over USB, and the sketch written
for that page, `helpinghand_bench.ino`. The page had never met the real hand, and the sketch
had never been compiled.

**What was removed.**

| Where | What |
|---|---|
| The site | The page at `/dashboard/student/test-your-code/`, its four scripts in `src/scripts/bench/`, and the sketch at `public/downloads/helpinghand_bench.ino`. Both addresses now answer "not found". |
| The student dashboard | The page's half of the "Practice" section: its heading, its paragraph and its button. "Practice" now holds the Simulator alone, with the heading, words and button it had, as one block of text and not the right-hand of two columns. |
| `scripts/screenshots.mjs` | The page's address. `npm run shots -- rehearsal` takes 14 pages, not 15. |
| This file | The section "Test your code", the 2026-11-28 date at the top, Lingbo's wiring item under "Who owes what", the two items about the page under "Not checked yet", and the page's name in the demo path, the pages table and the notes on the hand's colours and on rebuilding it. |
| The root `README.md` | The page's row under the pages that still need review, and its name in three rows of the table of files. |
| The offline copy | The page and the sketch; in `HOW-TO-OPEN.txt`, the page's step in the demo path, the line about Safari and the hand, and the closing section on driving the real hand. |

No other page named it. The nav, the footer, Home, Lessons, For teachers and the classroom
demo's two buttons were searched and needed no change.

**What stays.** Lesson 1's own program, in its Software part and as the download
`lesson-1-finger.ino`. The Arduino Mega wherever it is named as the kit's controller: The
Kit, the circuit, the cost table, Lesson 1's Hardware part. `src/scripts/hand/view.ts` and
`/hand-data.js`, which draw the 3D finger under the simulator's sixth step.

**To bring it back.** Commit `891c1a6` has all of it:
`git checkout 891c1a6 -- src/pages/dashboard/student/test-your-code.astro src/scripts/bench public/downloads/helpinghand_bench.ino`,
then the two-column "Practice" section from that commit's
`src/pages/dashboard/student.astro`, and the page's address in `scripts/screenshots.mjs`.

**Checked.** `npm run build` makes 18 pages where it made 19, and 41 files where it made
46. The type check gives no errors, no warnings and the same 36 hints. No built file names
the page, the sketch or the browser's serial port, and every link and file the built pages
ask for exists. Against the build before, the shared stylesheet lost four rules that only
this page used and nothing else. The student dashboard was looked at at 1440 and 390 px.
`screenshots/rehearsal/` was taken again: 14 pages at both widths, with no warning and no
error.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| "The arduino code" is the sketch written for this page. Lesson 1's program and its download stay | Lesson 1's Software part is that program, and The Problem's comparison counts it under "code" | Taking every Arduino program off the site, which would end Lesson 1 at Hardware |
| The page, its scripts and the sketch are deleted, not only unlinked | An unlinked page is still published and still in the offline copy | Removing the links and leaving the files |
| Earlier entries of this log, and the commit-by-commit account under "Where things stand", still name the page | They record what was built and checked on those dates | Rewriting them so that the name appears nowhere in this file |
| "Practice" keeps its label with one thing under it | The Simulator's block is then word for word what it was | Dropping the section, since "Your progress" already links to the simulator |
| `src/scripts/hand/view.ts` is unchanged | The simulator draws with it. Two things in it, `gripPose` and `turnBetween`, now have no caller | Deleting those two |
| Older pictures of the page are left: `screenshots/test-your-code/`, `screenshots/bench/`, one in `hand-final-v3/`, two each in `offline-copy/` and `rehearsal-before-2026-11-25/` | They are dated pictures of the site as it was, and the folder is not in git | Deleting them |

**Not done.** Seen in headless Chrome only. Not in `main`, so the live site still has the
page.

### 2026-11-29, night: the homepage's words a compact column with one-line headings, the hand a little larger

Lingbo: "can you make the caption text all one line and make it more compact while
increasing the size of the animation a bit while maintaining the overall size", then "i mean
maintain the overall widht not size". Shown three drawings of which lines would go on one
line, with the sizes each would need, Lingbo chose **"Headings only"**, and said "push" while
the check below was still running.

**How it works.** The hand's room is what is left to the right of the words (the entry
below), so a narrower column of words makes the hand larger while the page keeps its width
and its two equal margins. A heading only fits a narrower column on one line at a smaller
size. So the sizes came down and the column was given a width of its own.

**What changed**, on a laptop (1024 px and wider, with motion allowed):

| What | Before | Now |
|---|---|---|
| The words' column | As wide as "HelpingHand" at 68 px: 392 px | 22rem: 352 px at every window width |
| "Build one finger.", "See what moves.", "Try your own design." | 68 px, two lines each | 38 px, one line each (`white-space: nowrap`) |
| "HelpingHand" | 68 px | 56 px, the display size |
| The tagline | 30 px, two lines | 26 px, two lines |
| The text | 20 px | 18 px |
| "Try the simulator" | Beside the two buttons | On its own line under them: the three are 378 px wide |
| The first screen's hand, 1440 x 900 window | 637 x 420 px | 676 x 446 px |

It is one block of styles in `index.html`, under the scroll story's own rules: no markup and
no script changed. The hand script measures the column as before (`CLEAR` is 528 px in a
1440 px window, from 568) and sizes the hand for the wider room from the same table,
`STAGE_BOX`. A phone, a window narrower than 1024 px and the reduced-motion page do not
match the block and keep the larger type.

**The drawing said 40 px, a 335 px column and a hand about 10% larger. Measured, it is 38 px,
352 px and 6%.** The widths in the drawings were estimated from pictures. Measured in Chrome
with the page's font, "Try your own design." is 364 px wide at 40 px and 346 px at 38 px,
so it is the longest heading that sets the column. Same window, the box round what is drawn:

| Step | Scene | Entry below | Now |
|---|---|---|---|
| 0 | First screen, the closed hand | 637 x 420 | 676 x 446 |
| 1500 | The open hand, held out | 638 x 486 | 677 x 516 |
| 2300 | The four modules coming out | 638 x 656 | 677 x 696 |
| 3450 | The fingers as lines of parts | 436 x 773 | 436 x 773 |
| 6650 | The one finger, curled | 442 x 542 | 469 x 576 |
| 9600 | The one finger, straight | 610 x 494 | 647 x 524 |
| 10700 | The fingers held above the palm | 416 x 778 | 416 x 778 |
| 11200 | The whole hand before it comes apart | 538 x 647 | 545 x 655 |
| 12000 | The hand in parts | 628 x 745 | 651 x 774 |
| 12990 | The mark | 487 x 627 | 487 x 627 |

The scenes that are wider than they are tall grew by 6%. The three that already ran the
height of the stage are the size they were.

**Checked.** The story was filmed at 85 steps at 1440 x 900, 1280 x 720 and 1024 x 768, with
the filming script the session that built the hand's stage wrote. At all three the hand is
never closer than 50 px to the words, never past the column's right edge, and never closer
than 25 px to the foot of the stage. It is never closer than 22 px to the nav except at one
step: at 1280 x 720, step 10000, on the way back to the whole hand, it is 15 px from the nav,
3 px inside the margin the script keeps (it was 18 px before). No script error. A phone
(390 x 844) and a 900 x 760 window at four steps, and the reduced-motion page at 1440, 1024
and 390 px wide, are pixel for pixel what the commit before shows. At 1024 px wide the
column is 6 px wider than it was, so the hand there is about 1% smaller; from about 1100 px
wide it is larger.

Pictures are in `screenshots/compact-words/`: `first-screen-1440-before.png` and
`first-screen-1440.png`; `story-1440-before.png` and `story-1440.png`, 21 steps each; and
the story at 1280 x 720 and 1024 x 768.

**Decided here, not by Lingbo.**

| Choice | Why | Not taken |
|---|---|---|
| 38 px headings in a 352 px column | The two numbers in the drawing could not both hold. This is the middle: headings 2 px smaller than drawn, a hand 6% larger. | 40 px in a 368 px column (the hand 4% larger). 36 px in a 336 px column (9% larger). |
| The gap between the words and the hand stays 48 px | Changing it means changing the hand script, and the frames between scenes were checked for this gap. | 32 px, which would give the hand another 2%. |
| The column is a fixed 22rem | Before, its width came from the longest word and from the window, so it changed from one window to the next. One width means the headings fit at every laptop size. | A column that follows the window. |
| It starts at 1024 px wide, not 896 | Between the two the old column is narrower than 352 px, so the new one would have made the hand smaller there. | The same block from 896 px. |
| The text is 18 px and the tagline 26 px, neither of them a size of the scale | They are the sizes in the drawing Lingbo chose. The stylesheet's opening note now says the story's words are the one exception to the five sizes, where it said its headings. | 17 and 24 or 30 px, the scale's own. |
| "Try the simulator" drops to its own line | The three actions are 378 px wide. It was in the drawing. | Smaller buttons. |
| The one frame 3 px inside the nav's margin is left | It is 15 px clear of the nav, at one window size, for a moment. Curing it means measuring the table of boxes again. | Refitting `STAGE_BOX`. |

**Not done.** Seen only as frames from headless Chrome: it needs one look in a real browser
at the window size the demo will use. The phone's words are as they were.

### 2026-11-29, late evening: the homepage's hand kept inside the page's column, so the two sides match

Lingbo, on seeing the entry below: "its not symmetrical with the white space on the sides
fix that". Asked which way to make the sides equal, with two drawings and the sizes each
would give, Lingbo chose **"Hand inside the column"**: the hand stops where the nav's
column ends, and the words stay where they are.

**What was uneven.** In a 1440 x 900 window the words start 176 px from the left edge,
under the logo. The hand's room ran to 28 px from the window's right edge, so on the first
screen the hand ended 41 px from it, 135 px past the "Classroom demo" button above.

**What changed.** The hand's room now ends where the page's column ends: as far from the
window's right edge as the words start from its left. The script measures that distance
from the words themselves (`INSET` in `measureWords()`), so it follows the page's column at
every window size. Nothing else changed: the words, the story and a phone's page are as in
the entry below.

**What it costs.** The room is 648 px wide where it was 796, so every scene that is wider
than it is tall is drawn smaller. Same window, the box round what is drawn:

| Step | Scene | This morning | Entry below | Now | White space, left of the words / right of the hand |
|---|---|---|---|---|---|
| 0 | First screen, the closed hand | 547 x 360 | 776 x 512 | 637 x 420 | 176 / 181 |
| 1500 | The open hand, held out | 735 x 561 | 779 x 595 | 638 x 486 | 176 / 182 |
| 2300 | The four modules coming out | 536 x 552 | 759 x 780 | 638 x 656 | 176 / 181 |
| 3450 | The fingers as lines of parts | 300 x 531 | 436 x 773 | 436 x 773 | 176 / 282 |
| 6650 | The one finger, curled | 510 x 625 | 545 x 669 | 442 x 542 | 176 / 369 |
| 9600 | The one finger, straight | 696 x 565 | 749 x 607 | 610 x 494 | 176 / 196 |
| 10700 | The fingers held above the palm | 385 x 720 | 416 x 778 | 416 x 778 | 176 / 292 |
| 11200 | The whole hand before it comes apart | 385 x 463 | 545 x 655 | 538 x 647 | 176 / 231 |
| 12000 | The hand in parts | 584 x 695 | 651 x 774 | 628 x 745 | 176 / 186 |
| 12990 | The mark | 487 x 627 | 487 x 627 | 487 x 627 | 176 / 262 |

The first screen's hand is still a sixth larger than this morning's. Two scenes are now
about 13% smaller than this morning's: the open hand, and the one finger through "Build one
finger" and "See what moves". Both were wider than the column this morning (the open hand
ran 98 px past it), so they cannot be inside it and as large. The tall scenes are as in
the entry below. Scenes narrower than the room stand in its middle, so their white space on
the right is larger than on the left: the sides match where the hand is at its widest.

One more effect: on a window wider than about 1150 px the wide scenes no longer grow with
the window, because the page's column stops growing at 1088 px. At 1920 x 1080 the first
screen's hand is 637 x 420 px, the same as at 1440 x 900, with 416 px of white space on
each side.

**Checked.** No script error at the same seven window sizes. At each of them the first
screen's hand ends 4 or 5 px inside the column's right edge, and at no step filmed (93 at
1440 x 900, 29 at the others) does the hand pass it, come closer than 48 px to the words,
22 px to the nav or 26 px to the foot of the stage. The phone, the tablet and the
reduced-motion page are again pixel for pixel what `a3ecbb3` shows. One row of `STAGE_BOX`
was wrong in the entry below and is corrected: step 300 had been measured straight after a
long jump in the scroll, before the hand had settled, and was measured 7 px narrow.

Pictures: `screenshots/hand-beside/` was taken again (`first-screen-1440.png`,
`story-1440.png` and the three other sizes); the two `-before` pictures there are still
this morning's.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The right edge is measured from the words' own left edge | The two sides then match at every window size without a number to keep in step with the stylesheet | A fixed number of pixels |
| The hand may touch the column's edge: no extra margin there | The nav's button ends on that line too | A margin inside the column, and a smaller hand |
| The closing mark keeps its size | It is 487 px wide and the room is 648; the room only limits it on a window narrower than it is tall | Shrinking it with the room |

**Not done.** Seen as frames from headless Chrome only. The two smaller scenes are the
price of the choice; the option not chosen, moving words and hand left together until both
sides have 109 px, keeps the hand's size and takes the title out of line with the logo.

### 2026-11-29, evening: the homepage's words back on the left, the hand as large as fits beside them

**The hand's room was narrowed later the same evening: the entry above.** The words, the
sizes of the tall scenes and how it is built are still as written here; the widths of the
wide scenes and the margin on the right are not.

Lingbo, on seeing the change in the entry below: "the formatting for the text is too small
now and its placed oddly". Asked where the words should go, with four drawings to choose
from (above the hand, under it, on the left as before, or where they were but larger),
Lingbo chose **"On the left, as before"**: the words in their column on the left at their
earlier sizes, and the hand beside them as large as fits.

**What changed.** The words, the four dashes, "Skip animation" and "Scroll to explore" are
exactly what they were before the entry below: title 68 px, tagline 30, text 20, the three
scene headings 68, in the left column. The caption along the foot of the stage, the rule on
the bottom edge and the link in the top corner are gone. What is kept from that change is
its aim: on a laptop the hand is drawn as large as the room to the right of the words
allows, and stands in the middle of that room, where before today it stood at a fixed spot
and a fixed size.

**How large the hand is drawn**, in a 1440 x 900 window, the box round what is drawn:

| Step | Scene | Before today | Now |
|---|---|---|---|
| 0 | First screen, the closed hand | 547 x 360 | 776 x 512 |
| 1500 | The open hand, held out | 735 x 561 | 779 x 595 |
| 2300 | The four modules coming out | 536 x 552 | 759 x 780 |
| 3450 | The fingers as lines of parts | 300 x 531 | 436 x 773 |
| 4100 | The one line that is left | 100 x 645 (cut off at the foot) | 108 x 727 (whole) |
| 6650 | The one finger, curled | 510 x 625 | 545 x 669 |
| 9600 | The one finger, straight | 696 x 565 | 749 x 607 |
| 10700 | The fingers held above the palm | 385 x 720 | 416 x 778 |
| 11200 | The whole hand before it comes apart | 385 x 463 | 545 x 655 |
| 12000 | The hand in parts | 584 x 695 | 651 x 774 |
| 12990 | The mark | 487 x 627 | 487 x 627 |

The first screen's hand is 1.42 times as wide and as tall as it was this morning. Every
step filmed is larger than it was except two: the mark, which is the same, and step 10200,
a moment on the way back to the whole hand, which is 6% smaller. The one finger is 7%
larger, not more: it lies at its old angle again, because the room beside the words is
about square and the finger at that angle already fills it.

**How it is built.** The homepage was taken back to what it was before the entry below
(commit `a3ecbb3`), and one thing was added to that: the hand script measures how far
across the stage the words reach, takes the stage to their right as the hand's room, and
for each scene draws the hand at the largest size that keeps a measured box inside that
room. The boxes are the table `STAGE_BOX`. "The hand's size and place", under "The hand on
the homepage", says how it works and how to change it. Against `a3ecbb3`, `index.html`
differs by 93 lines added and 29 removed, all in the scroll story's styles and the hand
script; no markup changed.

**Checked.** No script error at 1440 x 900, 1512 x 860, 1366 x 768, 1280 x 720,
1920 x 1080, 1024 x 768 and 900 x 760. At 1440 x 900, filmed at 85 steps, the hand is
never closer than 52 px to the words, 24 px to the window's right edge, 23 px to the nav
or 27 px to the foot of the stage; at the other six sizes, filmed at 26 steps, never closer
than 48, 26, 18 and 21 px. On a phone (390 x 844) and a tablet (768 x 1024), 12 frames are
pixel for pixel what `a3ecbb3` shows, and so is the reduced-motion page at 1440, 1024 and
390 px wide. The hand's data in `index.html` is byte for byte what it was.

Pictures are in `screenshots/hand-beside/`: `first-screen-1440-before.png` (this morning)
and `first-screen-1440.png`; `story-1440-before.png` and `story-1440.png`, 21 steps each;
and the story at 1024 x 768, 1280 x 720 and 1920 x 1080. `screenshots/hand-stage/` holds
the caption version that this replaced.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The words are restored exactly, dashes included | "As before" was the choice. The dashes that filled bit by bit, part of the caption version, went with it: on four short dashes the first one's sliver of fill looked like a fault | Keeping the filling dashes |
| The hand is put in the middle of its room and sized scene by scene | It is what makes "as large as fits" true at every window size: the room's shape changes with the window, so a fixed size per scene would overflow on one laptop or waste room on another | The old fixed spot with one larger size |
| 48 px between the words and the hand, 28 px to the window's edge, 18 to the nav, 22 to the foot | Close enough to use the room, far enough that the palm never crowds the title | Wider margins and a smaller hand |
| The whole hand, just before it comes apart, is drawn about a sixth smaller than would fit | At full size the view came in by half within 200 steps as the last fingers dropped | Filling the room there too |
| The one finger lies at its old angle | Laid flatter, as in the caption version, it is limited by the room's width and comes out smaller | The flatter lay |

**Not done.** Like every change to the story it has been seen only as frames from headless
Chrome; it needs one look in Chrome on the laptop that will show it. The view now moves
between scenes in ways it did not: as the hand opens on the first screen, for one, it used
to come a quarter closer and now draws back about 6%, because the first screen's hand
starts as large as the room allows. If any of those reads as restless in motion, the row
to change is named in "The hand's size and place".

### 2026-11-29: the homepage hand in the middle of the whole screen, the words as its caption

**Replaced the same evening by the entry above**: Lingbo found the words too small and
oddly placed under the hand, and chose to have them back on the left. What follows is kept
as the record of what was tried and measured; the caption, the rule on the bottom edge,
`STAGE_KEYS` and `STAGE_LAY` it describes are no longer in the page.

Lingbo: "the animation for the home page should be larger and a more central focus rather
than only taking up half of the screen". Nothing more was said and no question was asked
back, so how those words were built is this session's: it is in "Decided here" below. This
is the second change of the day; the entry under this one is the first, made by another
session in the same folder.

**What was measured first** (a 1440 x 900 window, where the stage under the nav is
1440 x 836 px). The hand stood in the right 64% of the stage and the words had the left
36%. On the first screen the hand was drawn 547 x 360 px, a sixth of the stage, with its
middle 184 px right of the stage's middle. The later scenes were already 552 to 720 px
tall. So it is the stage's height that limits the hand, not its width, and the room to
give it was at the sides and under the words.

**What changed**, on a laptop (896 px and wider, with motion allowed):

| What | Before | Now |
|---|---|---|
| Where the hand stands | In the right two thirds of the stage | In the middle of the whole stage, kept there as parts leave it and come back |
| The words | A column down the left third | A caption across the foot of the stage on the page's 5:7 split: heading on the left, text on the right |
| Sizes of the words | Heading 68 px, tagline 30, text 20 | "HelpingHand" 56 px (the display size), the tagline 30, the three scene headings 30 (the statement size), text 17. The story now uses only the site's five sizes on a laptop |
| How much of the stage the words take | 36% of the width, all of the height | 165 px of the height on the first screen, 73 px for the other three captions |
| "Skip animation" | Beside the dashes, under the words | The stage's top right corner |
| The four dashes | Four 32 px dashes, each lit once its caption has begun | A 4 px rule along the very foot of the stage, edge to edge. Each part is as long as its share of the story (13%, 41%, 22%, 24%) and fills as the scroll goes through it |
| "Scroll to explore" | Under the dashes | Under the hand, in the middle, until the first scroll |
| The one finger (the second and third captions) | Lying at about 32 degrees | Lying at about 9 degrees, so it can run the width of the stage |

The story itself did not change: the same moves at the same steps, the same colours, the
same 780 screens of scroll. Only where the picture stands and how large it is drawn.

**How large the hand is drawn now**, same window, the box round what is drawn:

| Step | Scene | Before | Now |
|---|---|---|---|
| 0 | First screen, the closed hand | 547 x 360 | 846 x 557 |
| 1500 | The open hand, held out | 735 x 561 | 804 x 614 |
| 2300 | The four modules coming out | 536 x 552 | 681 x 700 |
| 3450 | The fingers as lines of parts | 300 x 531 | 354 x 629 |
| 4100 | The one line that is left | 100 x 645 (cut off at the foot) | 104 x 688 (whole) |
| 6650 | The one finger, curled | 510 x 625 | 915 x 656 |
| 9600 | The one finger, straight | 696 x 565 | 1178 x 402 |
| 10700 | The fingers held above the palm | 385 x 720 | 377 x 704 |
| 11200 | The whole hand before it comes apart | 385 x 463 | 494 x 596 |
| 12000 | The hand in parts | 584 x 695 | 583 x 692 |
| 12990 | The mark | 487 x 627 | 492 x 633 |

The first screen's hand is 1.55 times as wide and covers 2.4 times the area. The one finger
is drawn 1.44 times as large. Three scenes are the size they were, because they already
ran the height of the stage: the fingers held above the palm, the hand in parts, the mark.
Before, the hand's middle was 107 to 290 px right of the stage's middle at every step
filmed. Now it is within 30 px of the middle at 68 of 85 steps. The others are moments
when one part swings out to a side and the view does not chase it: the thumb opening
(58 px at step 600), the one finger being rebuilt and then curling back over its own
housing (up to 228 px, the housing stays where it is), and the view on its way back to the
whole hand (90 px at step 10000).

**How it is built.** The canvas already filled the stage. Three things are new in the hand
script, all used only on the laptop's stage: the hand is sized by the room above the
words and stood in the middle of that room; a table, `STAGE_KEYS`, says at 23 steps of the
story how much larger to draw the hand and how far to move the picture down and across,
with a smooth line between the steps; and the one module is laid flatter (`STAGE_LAY`).
The story's own dials and moves were not touched, so a phone's story is the same numbers
as before. "The hand on the homepage" below says how to change any of it.

**Checked.** No script error at 1440 x 900, 1512 x 860, 1366 x 768, 1280 x 720,
1920 x 1080, 1024 x 768 and 900 x 760. At 1440 x 900, filmed at 85 steps, the hand is
never closer than 19 px to the nav or 18 px to the words. The least room at the sides is
56 px at 1024 x 768 and 41 px at 900 x 760. On a phone (390 x 844) and a tablet
(768 x 1024) the hand and the words are where they were at 11 steps; the only change is
that the dashes fill. With reduced motion the page is the same picture as before, pixel
for pixel, at 1440, 1024 and 390 px wide. The hand's data in `index.html` (the block
between the two `HAND-DATA` comments) is byte for byte what it was.

Pictures are in `screenshots/hand-stage/`: `first-screen-1440-before.png` and
`first-screen-1440.png`; `story-1440-before.png` and `story-1440.png`, 21 steps of the
story each; and the story at 1024 x 768, 1280 x 720 and 1920 x 1080.

**Decided here, not by Lingbo.**

| Decision | Why | The option not taken |
|---|---|---|
| The words go under the hand, as a caption | The hand cannot be in the middle with a column of words beside it, and laid over the hand at the sides the words run into it in the open-hand scenes. Under it, the hand has the full width | Words kept on the left with a larger hand beside them: about as large, but still off to one side |
| The caption is small: 56, 30 and 17 px | Every pixel of the caption's height is taken from the hand, which is limited by height. These are the site's own sizes, so the homepage's one exception to the five sizes is gone on a laptop | The 68 px headings kept, in a taller caption |
| "Skip animation" in the top corner, the dashes as a rule on the bottom edge | A row for them under the caption cost the hand 46 px of height | The row kept under the caption |
| The dashes fill bit by bit and are as long as their parts of the story | Run across the whole stage, four blocks that switch on would not say how far along the story is. This does | Four equal blocks, each lit when its caption begins |
| The view draws back a little as the hand opens (it used to come closer) | The first screen is what everyone sees, so the closed hand is drawn as large as its room allows. The open hand is taller and needs the view further out | The first screen drawn smaller so that the view can still come closer |
| The picture is moved to keep what is on the stage in its middle | "A more central focus": once the palm fades, the fingers alone stood 120 px left of the middle | A view that stays where it was first pointed |
| The one finger lies flatter | At its old angle it could be drawn only 6% larger before its curl hit the nav. Flatter, it is 1.44 times as large | The old angle |
| The fingers held above the palm, the hand in parts and the mark stay the size they were | They ran the height of the stage already; the caption takes 73 px of it and the framing gives the rest back | Making them larger by letting them run off the stage |
| The phone and the reduced-motion page are left as they were | The phone pass waits until after Dec 1, and Lingbo's words were about the half-screen layout a laptop shows | The same caption layout on a phone |

**Not done.** It has been seen only as frames from headless Chrome, like every change to
the story: it needs one look in Chrome on the laptop that will show it, at the window size
it will be shown at. A window less than about 600 px tall leaves the hand little room. If
the three scene headings read too small at 30 px, the size is one line in the laptop block
of the stylesheet (`.story-scene h2`), and a taller caption takes its height from the hand
without anything else needing to change.

### 2026-11-29: the Simulator and For teachers inside Lessons, and the Lessons page as a contents page

Lingbo: "move the simulator and for teachers into the lessons section and update the
structure of the lessons page to follow in the style of vitaly freedman". Nothing more was
said and no question was asked back, so how those words were read is this session's: it is
in "Decided here" below.

**What "the style of Vitaly Friedman" was taken to mean.** Two things of his were read on
the day. Nothing was taken from memory.

- His own course page, <https://smart-interface-design-patterns.com/>, the one page of his
  that lists lessons. From the top it is: a title; one line of facts ("40 video lessons +
  4-weeks UX training"); links down the page ("Jump to details", "Jump to the table of
  contents"); every lesson in one numbered list in one format (number, title, a paragraph,
  "Duration", and "Coming soon!" on the ones not out yet); then what else comes with the
  course, as a list of bold names with a line each. No lesson is folded away.
- His Smashing Magazine articles on navigation and accordions (2017, 2021, 2022). The rules
  used here: no menu that opens on hover; a label does one job ("avoid overloading category
  titles with multiple functions"), so no label that is a link and also opens a menu;
  "make links obvious by underlining them"; and, for a small site, "perhaps we don't need
  to show all levels of navigation".

**What changed.**

| Where | What |
|---|---|
| Every page | The nav has four links, The Problem, The Kit, Lessons and Team, and the "Classroom demo" button. "Lessons" is a plain link and stays lit on the Simulator and on For teachers. The footer lists those two set in under Lessons. Home's own copy of the nav and the footer changed with them. |
| Addresses | The Simulator is `/lessons/simulator/` (it was `/dashboard/student/simulator/`). For teachers is `/lessons/teachers/` (it was `/teachers/`). Neither old address was ever on the live site, so nothing is left at them. Every link on the site changed, and so did `scripts/screenshots.mjs` and `src/data/ratings.ts`. |
| The Simulator | It opens for anyone. It was a page of the student dashboard and sent a visitor without the student role to the classroom demo's front door, which is why every link to it went through `/signin/?as=student`. Those are plain links now, and following one no longer makes the visitor a student. Its breadcrumb is "Lessons / Simulator". The student dashboard still links to it. |
| For teachers | The same page, with the breadcrumb "Lessons / For teachers". |
| Lessons | Rebuilt: see the next paragraph. |
| Lesson 1's pages | The breadcrumb starts "Lessons" (it said "Beginner track"), so that page has one name everywhere. |

**The Lessons page, from the top.**

1. The title and the sentence under it, as they were, then **"On this page"**: three links
   down the page, each with one fact. "Lessons: 1 of 4 ready to open". "Simulator: 6 steps,
   no kit needed". "For teachers: Class time and cost". The two counts are worked out from
   the lessons and from the simulator's steps.
2. **Lessons**: all four lessons in one numbered list and one format: "Lesson N", the title
   if it has one, its label ("Demo · subject to change" or "Coming soon"), and what it
   covers. Lesson 1 also has its minutes, the button "Open Lesson 1", and its three parts as
   numbered lines in the parts' colours, each a link with its minutes. Before, Lesson 1 was
   a section of its own with three boxes and the others were rows under "Coming next".
3. **Simulator**: "Six steps, from a see-saw to the finger.", the button, and the six steps
   by name. Each name opens the simulator on that step (`#step-1` to `#step-6`, which the
   simulator has understood since 2026-11-25).
4. **For teachers**: the sentence about teacher notes, two buttons, and that page's five
   sections by their own names ("In class", "What it costs", "What you need", "See it for
   yourself", "Questions"). Each is a link to that section, with one fact beside it read
   from the same data that page uses.

All three sections use one layout: on the left what the thing is and the way in, on the
right a ruled list of what is inside it. "Teaching it" is gone as a section: its sentence
leads "For teachers" and its two buttons are there.

New in `src/styles/global.css`: `jump` (the contents under a title), `lesson-list`, and
`contents-list` (numbered lines that are links). `Arrow` has a fourth direction, `down`, for
a link that goes down the same page. `LESSONS_HOME` in `src/lib/lessons.ts` is the address
the nav, the footer and the breadcrumbs use for "Lessons".

**Decided here, not by Lingbo.** Say so if any of these should change.

| Choice | Why | Not taken |
|---|---|---|
| "The style of Vitaly Friedman" is the order of his course page and his rules for navigation | It is the one page of his that lists lessons, and the request was about a lessons page and a nav. | Copying the look of his site (its colours and type). Asking first what was meant. |
| The two are pages inside Lessons, each with a section on the Lessons page | The simulator is a tool and needs a page of its own. For teachers is five sections, and would have tripled the Lessons page. | Folding both whole into the Lessons page. |
| No menu under "Lessons" in the nav | There are three things in the section. His rule is that a label does one job. A menu would also have to be built twice, since Home has its own copy of the nav, two days before Dec 1. | A menu that opens on a click, holding "All lessons", "Simulator" and "For teachers". It is a small job if wanted. |
| The addresses moved, and nothing is left at the old ones | The address, the breadcrumb and the lit nav link then all say "Lessons". Neither old address was live. | Changing the nav only. A page at each old address that sends the reader on. |
| The simulator opens without the student role | A page listed under Lessons should open for anyone. | Keeping it behind the classroom demo. |
| "Try the simulator" stays on Home's first screen, and Home's "Try it now" keeps its card | Lingbo's words were about the nav. From Home it is now the only way to the simulator in one click. | Taking both off Home. |
| Lesson 1's title is large and the coming lessons' titles are small | One list in one format, as on his page, but the one lesson that opens should be found first. | All four the same size. |
| On this page the three parts lost their one-line descriptions | They are on the lesson's own page, and the sentence under the title says what CAD is. | Three boxes with descriptions, as before. |
| A lesson's breadcrumb says "Lessons", not "Beginner track" | The page it goes to is called Lessons in the nav, and only one track has a page. | Two names for one page. |
| A lesson that is not out is not a link | A click that lands on "Coming soon" is wasted. Lesson 2 has a page, and this page did not link to it before either. | Linking Lesson 2's row. |
| No "back to top" links, and nothing that sticks while scrolling | The page is under three screens at 1440px. | His longer pages have both. |

**Checked.** `npm run build` makes 19 pages. `npm run check` has no error in the site's own
files (the same nine as before, all in `screenshots/roadmap-queue/draft-source/`). A script
followed every link between the built pages: 231 links, none broken, and every `#place`
they name exists. `npm run shots -- rehearsal` printed no script error; the Lessons page was
also looked at 1024px wide. `/lessons/simulator/#step-3` was opened in headless Chrome with
no role set and showed "A four-bar". Not checked: a real browser, a real phone, and the
phone's menu beyond the 390px pictures.

### 2026-11-25: a judge's and a teacher's read, after the overhaul

Lingbo: "you are a potential customer/judge of our website. provide criticism and what you
need to change. whether it be things be more concise or whatever". The site was read at
commit `b4ff63f`: every page's text from `dist/`, and the pictures in
`screenshots/rehearsal/` at 1440px. The phone width was not reviewed (it waits until after
Dec 1). 22 problems were listed, and Lingbo answered four questions, taking the first option
of each.

**What the read found**, the seven that would cost most with a judge:

1. Lesson 1 did what the pitch attacks. The Problem says the trouble is "steps with no
   reasons" and Home says "Change a link, predict how the grip will move, then test it", but
   the CAD part was five steps of "match the example" and the simulator, where a bar can be
   changed, was three clicks deep.
2. Nothing on the site is real: every picture is from the CAD.
3. The price was exact to the cent ($153.41) with a 20% contingency in it, and sat beside
   selling prices.
4. The Problem led with figures on competition teams and ended by saying HelpingHand does
   not replace competition robotics.
5. The Problem's closing band said that, and beside it offered an alternative to "(FIRST,
   VEX, LEGO, etc.)".
6. VEX's row says "To be confirmed" twice.
7. "How we compare" shows HelpingHand explaining 6 of 49 concepts against VEX's 39, with no
   line saying it is one lesson against finished curricula.

**Lingbo's four answers.**

| Question | Answer |
|---|---|
| How much to build now | Wording and structure: the wording fixes, the simulator in the nav and on Home's first screen, a "Change it" step in Lesson 1's CAD part, the hand's size on The Kit, "What is in the box" renamed, and a "before class" line in Lesson 1. |
| What leads The Problem | The hands-on figures (42% and 29%) with the price gap. The competition-team figures go into "All the figures", $24,250 goes, and FIRST leaves the closing band's list. |
| How the price reads | "About $150 in parts" in headlines and comparison rows, "parts, not a price" in the row itself, "about $920" for a class of 24. The exact table stays on The Kit. |
| "How we compare" | A framing line at the top. The tables stay. |

**What changed, page by page.**

| Page | Change |
|---|---|
| Every page | The nav has a sixth link, Simulator, after Lessons: it goes in as a student and opens the simulator in one click (`demo()` in `src/lib/url.ts`). The footer lists it too. The footer's last line is "HelpingHand is a prototype." Checked at 1024, 1152 and 1280px wide: the six links and the button fit on one line. |
| Home | "About $150 in parts for one hand." A third action on the first screen, the link "Try the simulator". The kit section's sentence is "One finger first. Then the whole hand." (it was The Kit's header, word for word). The strip is $920 for a class of 24, 3 class sessions in Lesson 1, and 11+. |
| The Problem | The header's two numbers are 42% (used coding programs, robots or 3D printers in class) and 29% (built an electrical circuit), from the Gallup and Walton report, printed page 4, read again that day. The first section is "In most classrooms": 51% of middle school science classes, 14% of middle school science teachers, and $529.95 for LEGO's kit for four. "Access" in "All the figures" holds the three figures that led. Still 18 figures in that row. The closing band's second objective ends "(VEX, LEGO, etc.)". "How we compare" opens with a boxed line: "HelpingHand has one lesson so far. The others are finished curricula." The drawing's link opens the simulator directly. Our row says "About $150" and "Parts, not a price". |
| The Kit | The size is in "The hand": about 32 × 26 cm, a little larger than a sheet of printer paper, 11 cm thick, with a link to the roadmap's step on halving it. "About $150 in parts for one hand", with $153.41 in the sentence under it and in the table. "What is in the box" is "What one hand is made of", and its sentence is "The body is printed. The rest is bought." The closing band is two short lines and the button. |
| Lessons, Lesson 1 | The title is "Design it. Wire it. Program it." The CAD part ends with a new step, "Change it": predict, test in step 3 of the simulator ("A four-bar", whose slider changes the crank and shows how far the far bar swings), then change one link in a copy of the CAD file and write what it will do. It has a teacher note with the simulator's own numbers (28°, 49°, 76°). The CAD part is 55 minutes and the lesson 130. Materials starts with "Finger module, printed and assembled before the Hardware part", and the overview's teacher notes have "Before class". Lesson 2 no longer says the gear train is "in the knuckle". |
| For teachers | "About $920 in parts for a class of 24", and the table's row says "Parts, not a price". Five questions, from eight. The closing band is two short lines and the button. |
| Classroom demo | Due dates are "in 2 days", "in 6 days" and "in 11 days": they were Nov 10, 14 and 19. The teacher dashboard has no "Assign a lesson" button, which was switched off. The simulator opens on the step a link names (`#step-3`), and `/signin/` lets a link carry that through. |
| Team | The roadmap's four steps are plain sentences. The closing band lost its last sentence. |

**One name for the three parts.** What a student does is design, wire, program. The parts
of a lesson are labelled CAD, Hardware, Software. The subjects (mechanics, circuits, coding)
are named once, in The Kit's header, which is the poster's sentence. "Design it. Build it.
Code it." is gone.

**Decided here, not by Lingbo.** Say so if any of these should change.

| Choice | Why | Not taken |
|---|---|---|
| The three panels under The Problem's header are a class (51%), a teacher (14%) and LEGO's price | Lingbo's answer named the header's two figures and the price gap. The other two had to be figures already on the page with a checked source, and these two are for middle school, where HelpingHand starts. | Keeping 35% and 46% on show. |
| "Change it" is ten minutes at the end of the CAD part, tested in the simulator, and the changed finger is not printed | It is the smallest step that makes the site's claim true in Lesson 1, and the simulator's four-bar already has the slider. | A change tested on the real finger, which needs a print; a slider on the simulator's finger step, which has none. |
| The CAD part is 55 minutes and the lesson 130 | A step was added. Billy to say whether it fits. | Calling it 45 still. |
| The CAD part's one-line description, used for every lesson, ends "Then change one piece and predict what it does." | It is the product's claim. Lessons 2 to 4 are not written, so it binds them. | Leaving the line as it was. |
| Lesson 2 keeps its title and its summary | The titles of Lessons 2 to 4 are Lingbo's to give, and two "planned" marks in "How we compare" rest on the gears. The page now says where the gear train goes is not decided. | Retitling it for the screw drive, which the hand has. |
| "Before class" says print and assemble one finger module for each group, and gives no time | Part 2 wires "the motor in the finger module" and nothing said where the module comes from. Nobody has timed a print. | A guessed print time. |
| "Try the simulator" on Home is a link beside the two buttons | A third box crowded the first screen. "For teachers" stays where the first-visit pass put it. | The simulator in place of "For teachers". |
| Home's strip shows a class's cost and Lesson 1's sessions | The price for one hand is already on the first screen, and a count of motors is not something a buyer weighs. | "$153.41" and "Motors: 6". |
| The size is compared with a sheet of printer paper | 32 × 26 cm against 21.6 × 27.9 cm: true and easy to picture. | "Twice a real hand", which is rougher. |
| "Request a kit" keeps its name, and still writes to all four | Lingbo asked for both. The review's point stands: the button leads to "Kits are not for sale yet". | "Tell us about your class". |
| The roadmap's third step says what the backend is for: real accounts | "Finalize website backend" told a reader nothing, and the plan already says real login is a roadmap item. | The poster's words. |
| The poster's own sentences are left alone | The Problem's opening ("Furthermore, many existing robotics kits are uninspired") and the goal sentence are the team's words, and the poster is on show beside the site. The review found both weak. | Rewriting them. |
| Due dates count from today | They can never be in the past. | Calendar dates after Dec 1. |
| A rounded price is to the nearest $10 (`about()` in `src/data/compare.ts`) | $153.41 reads as "about $150" and $920.46 as "about $920". | Nearest $5 or $50. |

**From the read, and not done.** Each needs the team: see [Who owes what](#who-owes-what).
A photograph or a short video of a printed part moving. What the kit would sell for. VEX's
price and ages. Which motor is $1.16, when the CAD's Final v3 is built round VEX 393 motors.
The basis for "ages 11 and up" (the program uses `finger->run(FORWARD)`), and a grade band.
How long a hand takes to print. Lessons 3 and 4 say only "a third finger, a third mechanism".
Smaller things left as they are: Team's "why is it taught as three separate subjects?",
which no other page argues; "Test your code", which has sliders and no code; Home's first
frame, where the closed hand reads as a box with four levers (the story is frozen); the
student's Bookmarks; Materials repeated on all four pages of Lesson 1.

**Checked.** `npm run build` makes 19 pages. `npm run check` has no error in the site's own
files (the nine it reports are in `screenshots/roadmap-queue/draft-source/`, which git
ignores). `npm run shots -- rehearsal` printed no script error and nothing loaded from
another site. The lesson's link was followed in headless Chrome and opened the simulator on
step 3 with "rocker: swings 49°". Not checked: a real phone, and how the sixth nav link sits
in the phone's menu beyond the 390px pictures.

### 2026-11-25: the design overhaul, after a designer's review

Lingbo: "you are a professional designer that is going through our website for the first
time. Provide critical feedback with a plan to overhaul the design and formattting to be
more concise, clear and aesthetically pleasing". Two reviews were run apart from one
another on commit `a420005`, one by eye over all 65 review pictures and one measuring the
built pages in headless Chrome with a design detector, and their findings were checked
against the pictures. The score was 26 out of 40 on Nielsen's ten heuristics.

**What the review found**, in one line each: too many words, with the same facts on several
pages (The Problem alone was 1,536 words on show and about 2,660 more behind its rows and
its window; the price was told on four pages); nothing led, because every section had a
22px boxed label on top of a 26px bold sentence, and 23 font sizes were in use; no single
grid (five column splits, lists stopping at 60% of the width, header bands 40% empty,
lesson text at 91 to 95 characters a line); Home and the inner pages read as two sites, the
inner pages having no picture at all; and on a phone The Kit ran off the right edge.

**Lingbo's four answers**, to four questions put with the review:

| Question | Answer |
|---|---|
| How much to build now | Steps 1 to 4 (cut and merge, type and headings, layout, colour and pictures) and the fix for The Kit on phones. The rest of the phone pass waits until after Dec 1. |
| Which heading leads | The sentence. The label shrinks to the small 13px box and the sentence grows to 30px. |
| The Problem's comparison | Four plain columns on the page (Option, Cost, Ages, How it gets built), HelpingHand first, one link a row. The ratings move into "How we compare". |
| Earlier asks that may change | All three: thin the floating parts on the homepage, the four addresses twice on Team and not three times, and Roadmap folded into Team. |

**What changed, page by page.**

| Page | Change |
|---|---|
| Every page | Five type sizes and three weights (it was 23 and four). The boxed label is small and the sentence under it is the heading. Two layouts, full width and a 5:7 split, with every rule, table and box on one right edge. Three status words in one look. Nav of five links: Roadmap is gone from it and from the footer. |
| Home | After the story, three sections where there were six: The kit (the sentence, the finger, and the three numbers as one strip, now in white because they are the product's own), Try it now, and the closing lime block. Gone: the Mechanics / Electronics / Programming columns, "From a guided build to your own design" with its table, and the team strip. The floating parts went from 112 to 13, in the two outer margins and the gaps above The kit and above the footer, none below 1000px wide, and the white backing behind text is gone with them. The four dashes and "Skip animation" fade out as the story ends. Below the story it is 2.2 screens at 1440, from 3.5. |
| The Problem | 671 words on show, from 1,536, and 3,553px tall at 1440, from 5,534. The comparison is four columns with HelpingHand first in lime. The ratings on mechanics, circuits and code, their legend, "How widely it is used" and "Cost to go further" are in "How we compare", where nothing is under 13px now. VEX's manual, the three quotations and "The other side" are one new row that opens, "The research, and VEX's own manual", between "All the figures" and "Sources". The navy band closes the page with the statement, Lingbo's sentence on not replacing competition robotics, the poster's goal and its two objectives. |
| The Kit | Five sections and a closing band, from eight: The hand, One finger, What it costs, What is in the box, and one row that opens, "Circuit and specifications". "How a lesson works" is gone (Lessons says it) and so is "What you need" (For teachers says it, and the page links there). "Request a kit" is in the closing band only. 4,143px at 1440, from 6,366. |
| Lessons, Lesson 1 | A lesson's three parts carry the hand's sky, orange and gold on their numbers. A part's page has a strip in its colour under the title. Inside a lesson a heading is a plain heading on a hairline, not a boxed label; text runs about 70 characters to a line with code and tables at the full column; a note or a tip is an outlined box, not a lime one. Code is coloured from the theme and the hand. A still of the finger sits in the Lessons header. |
| For teachers | The same five sections, on the new layout, with the part colours on "In class" and a still of the hand in the header. The questions run the full width. |
| Dashboards | "Demo data" is "Demo", and the strip says what is made up once. The student dashboard's "Test your code" and "Simulator" sections are one section, "Practice", of two columns. |
| Team | One section for the team: where it started on the left, the four people as rows on the right, initials on navy. A "Roadmap" section (`#next`) holds the poster's four next steps. "Talk to us" keeps its words and the "Request a kit" button; the four addresses are on the rows and in the footer. |
| Roadmap | The page is a redirect to `/team/#next`. |

Measured on the built site before and after, in headless Chrome at 1440 and 390px wide:

| | Before | After |
|---|---|---|
| Words on show, all pages | 6,677 | 5,355 |
| Length of all pages at 1440 | 53,876px | 47,171px |
| Length of all pages at 390 | 79,762px | 69,219px |
| Font sizes in use | 23 | 6, and the homepage title |
| Weights in use | 400, 500, 600, 700 | 400, 600, 700 |
| Text under 13px | on 3 pages | none |
| Pages that scroll sideways at 390 | The Kit | none |
| Detector findings in the source | 1 (a side stripe on The Problem) | 0 |

The detector's two remaining findings are both in `index.html` ("cramped padding" on the
closing block and the footer's last line) and both are false: the rendered padding is 56px
and 18px. No page throws a script error, and the type check has no error in the site's own
files (it reports nine in `screenshots/roadmap-queue/draft-source/`, a draft from
2026-11-24 that git ignores).

**Decided here, not by Lingbo.** Say so if any of these should change.

| Choice | Why | Not taken |
|---|---|---|
| A boxed label above a sentence is kept, small | Lingbo chose it from a drawing of the three options, and the label on its rule is the poster's own mark. The design tool used for the review calls a small label above a heading an overused pattern and would delete it. | No label at all: delete `<SectionLabel>` from a section and the sentence stands alone. |
| The scale is five sizes plus 13px | 13px is the boxed label, the status labels and code: the longest line of Lesson 1's program is 97 characters and fits its column at 13px and not at 14. | Code at 14px, scrolling sideways. |
| Lessons and dashboards keep a main column and a sidebar | They are worked in, not read once. So there are two layouts on the selling pages and a third on these. | Forcing the 5:7 split on them. |
| The three part colours are the fingertip's sky, the link's orange and the bar's gold | They are the three most different colours on the hand that take readable ink. | The hand's blues, which sit too near the navy. |
| The stills sit on the navy band, where the hand's navy palm is dark on dark | The fingers carry the picture, and a white tile in the band was louder than the title. | A light tile behind the hand; no picture on For teachers. |
| The poster's goal sentence stays on The Problem | The shortening had cut it, and it was then nowhere on the site. It is the team's own goal, in the poster's words. | Leaving it out. |
| What is cut from The Problem's argument | Three sentences that the remaining three already say: that beginners learn better with a guide, that a manual shows where and not why, and the list "supplied parts, numbered steps, a finished robot". Also "Every number on this page links to its source and carries its year", and "This is our first prototype aimed at solving this issue". | Keeping them in the row that opens. |
| Anchors `#about`, `#product`, `#learn` and `#team` are gone from the homepage | Their sections are gone, and nothing on the site linked to them. | Keeping empty anchors. |
| On the homepage's story the tagline is 30px semibold (it was 24px medium) and scene text 20px (19px); on a phone scene text is 14px (15px) | To put the story's words on the scale. At 17px on a short phone screen the hand's stage shrank by an eighth, so the phone steps down. | Leaving the story's text off the scale. |
| No parts float in the gaps between sections, or below 1000px wide | A part in an 84px gap sat 16px from a button and read as a stray mark; below 1000px no place holds a part of 40px. | Lingbo's wording was "in the side margins and between sections": the gap above The kit and the gap above the footer have two parts each, the others none. |
| The old review pictures are kept as `screenshots/rehearsal-before-2026-11-25/` | To look at before and after side by side. | Overwriting them. |
| The offline copy is a new zip and the two older ones are left | The older ones are the site as pushed. | Deleting them. |

**Not done.** The phone pass (step 5): the footer is still 842px on a phone, the part
switcher of a lesson still comes after its text there, and footer links are still 19px
tall. "How we compare" is long, about 6,700px of scrolling on a laptop. The two navy
figures from the 2018 survey still name their source as "Horizon Research, Report of the
2018 NSSME+"; the sentence under them says what that is. A photograph of a real printed
part, and four portraits, would do more for the inner pages than any of the above: both
are the team's to send.

### 2026-11-24: friendlier to someone seeing the site for the first time

Lingbo: "go through the website and determine what changes to the UI need to be made to make
it more friendly for potential customers and act as though you were first being introduced to
the website, what is confusing what needs to be changed and what else should we add". A
session walked every page of commit `7360977` as a teacher, a school buyer and a parent, and
reported. Then Lingbo: "fix the contradictions: we are using DC motors, remove the portion of
the kit that says no gears, lesson 1 is going to say 'demo subject to change' instead. the
arduino is 22.99 that is not a contradiction. fix the jargon and remove any of these unclear
references ... add in the price using the price table. add in a way to skip the animation
which is discrete but noticable. implement all changes you mention under the what to change
section and the what to add stuff keep the things you need from the team in mind".

**What the walk found**, in one line each: no price anywhere although the pitch is "more
affordable"; a first screen that never says "robotic hand kit" and offers nothing to click;
about eight screens of animation before the first fact; "Sign in" for what is a demo with no
accounts; no way to tell whether a school needs a 3D printer; seven of eight lesson cards
"coming soon"; about two dozen not-ready labels; and Lesson 1 teaching a servo.

**What changed, page by page.**

| Page | Change |
|---|---|
| Every page | Nav: "For teachers" added, "Sign in" renamed "Classroom demo". The footer follows, and its last line is now "Prototype. Lesson 1 is a demo and subject to change. The classroom demo uses made-up data." "Request a kit" opens with school, grade and class size already asked. |
| Home | First screen: "A robotic hand kit with lessons. Students ages 11 and up design it, wire it, and program it themselves. $153.41 in parts for one hand.", two buttons (See the kit, For teachers), and "Skip animation" beside the four dashes for the whole story. "The kit in numbers" leads with $153.41 in place of "3 areas of study". A new section, "Try it now", opens the simulator and the teacher view in one click. The closing block's second button is "For teachers". |
| The Kit | One status line under the title ("Prototype"), and none on the captions or in the tables. "What is in the box" became "The parts": printed in one column, bought in the other, with counts from the cost table. A new section, "What you need": a 3D printer, a computer, hex keys. The cost section gives the class figure, $920.46 for 24 students, and links to the comparison. "No gears." is gone. |
| Lessons | Lesson 1 shown whole, with its three parts and their minutes, and a button into the simulator. Lessons 2 to 4 are three plain rows under "Coming next". The intermediate track is one sentence, and its four placeholder pages and Lessons 3 and 4's pages are no longer built. "Teaching it" links the teacher view and For teachers. |
| Lesson 1 | The label is "Demo · subject to change" on the list and on all four pages (it was "Live" on the list and "Draft · under team review" on the pages). The hardware and software parts teach one DC motor on the motor shield, not a servo. "Show the teacher notes" is a button on the page. |
| For teachers (new, `/teachers/`) | Class time, the cost for a class beside LEGO Education's, what you need, three ways into the demo, and eight questions answered from facts already on the site. |
| Classroom demo (`/signin/`) | Title "See it as a teacher or a student." A link can name its role: `/signin/?as=teacher` goes straight to the teacher dashboard. |
| The Problem | "g = 0.49" said in plain words, "The figure on our poster." and "check again before quoting one in print" removed, the Lesson 1 row says DC motor. |
| Team, 404, student dashboard | "Photos and bios to come" removed; one line on what to write and that it reaches all four; "Pages that exist" is "Where to go"; the dashboard keeps one demo label, the strip under its title. |

**Words changed everywhere they appeared.** "students CAD, wire, and program" is "design, wire,
and program" (the poster's sentence, with its one verb a teacher may not know replaced);
"without following a finished kit" is "not by following a manual", the final poster's own
complaint about other kits; "sketch" is "program" outside Lesson 1, which now says once that
Arduino calls a program a sketch; "lead screw", "carriage" and "linkage" are "threaded rod",
"block" and "links"; "PLA, 0.4 mm nozzle, 0.2 mm layers, no supports" is "PLA plastic on an
ordinary 3D printer, with no support material"; "Final v3", "CAD of 22 Nov 2026", "#6-32",
"I²C bus", "gyroscope", "four-bar and a six-bar" and the note about rack and pinion are off
the pages. The circuit drawing keeps its labels: they are the poster's.

**Decided here, not by Lingbo**, with the option not taken:

- **Lesson 1's wiring and program for a DC motor.** One motor on the shield's terminal M1, the
  button on pin 2, the 7.2 V battery on the shield's power terminal, and a program that runs
  the motor for `runTime` (1.5 s) one way and then the other, since a DC motor has no angle
  to go to. Written from the Adafruit library's documentation, never compiled, never run.
  Not taken: leaving the servo text under the new label, or teaching the shield without the
  battery.
- **"Skip animation" sits beside the four dashes**, a small outlined label that stays for the
  whole story and jumps, without scrolling through it, to "The kit in numbers". Not taken: a
  button fixed in a corner of the stage (it covered the caption on a phone), or shortening
  the story (Lingbo said on 2026-11-21 it is frozen).
- **The first screen keeps "HelpingHand" and the tagline** and changes the sentence under
  them. Not taken: the reviewer's headline "A robotic hand your students design, wire and
  program".
- **The price is shown as "$153.41 in parts for one hand"**, never as a selling price, and the
  class figure assumes six hands for 24, from "one hand for a group of four".
- **"For teachers" is in the nav**, between Lessons and Roadmap. To keep the row from
  overflowing, "Switch role" moved out of the wide nav into the strip under each dashboard's
  title (it stays in the phone menu), and the company name beside the logo now gives way
  below 1152 px. Not taken: dropping Roadmap from the nav.
- **"Request a kit" still goes to all four addresses**, as Lingbo asked on 2026-11-19. The
  review asked for one address; there is none, so the footer and the Team page keep the four,
  and only the duplicate "Request a kit" link in the footer's Contact column went.
- **"Printed" and "bought", not "in the box".** Whether a kit comes with its parts printed is
  not decided, so the page does not say.
- **The print sizes on "What you need"** (16 × 18 cm, 14.5 cm tall) are the largest parts of
  Final v3 in the CAD notes. They will change if the hand is scaled down.
- **A lesson with nothing written gets no page.** Lessons 3 and 4 and the four intermediate
  placeholders are rows or a sentence; their files are still in `src/content/lessons/`.
- **Left alone:** the order of The Kit's sections, the story's length, the Team page's
  initials, the demo class's due dates, and the look of every page.

**Still missing, and the team's to supply**: a photo or video of a printed part moving; what
is on offer and on what terms; one address to write to; a grade band and standards; the tools
list; Billy's check of the DC-motor lesson and its wiring picture. All six are under
[Who owes what](#who-owes-what).

**Checked**: `npm run build`; the type check (no errors in `src/`); a headless-browser run of
the skip link at both widths, the four one-click demo links, the teacher-notes button, the nav
row at five widths with and without a role, and sideways scroll at 390 px on every changed
page. Pictures: `screenshots/rehearsal/`.

### 2026-11-24: The Problem rebuilt round a comparison, with motion

Lingbo, in a grilling round of 21 questions: "currently the problem page is too large also
make it interesting using animations from anime.js I also want a section comparing the
current solutions and what issues they have ... a comparison table with different metrics
(ex. affordability, scalability, num concepts taught). Also emphasize how many kits are
currently like lego kits where you can follow the steps compelte the robot and not learn the
underlying concepts".

**What Lingbo decided**, question by question:

| Question | Lingbo's answer |
|---|---|
| What the page argues | "the problem is schools dont have access to robotics and their options if they do have access are bad" |
| How much to cut | Five sections; every other figure folds into one closed "All the figures" block |
| Which options | Five widely used ones against ours: LEGO Education's Computer Science & AI kit, the VEX V5 Competition Starter Kit (Lingbo's pick over VEX IQ), Makeblock mBot2, Sphero BOLT+, FIRST Tech Challenge. Not called "the five most popular": no open source ranks them |
| Scalability | Grows with the learner, "and also cheap to add extension and more advanced exercises / goals" |
| Concepts | Mechanics, rated against a list compiled from public lists such as "the purdue vex wiki", with "our methodology and standards" linked from the table. Circuits and code stay open for now |
| What is unfinished on our side | "Anything that isnt implmented do an * and add (WIP)" |
| Our cost | The team's cost table, $153.41 in parts, shown as a parts cost and not as a price; one hand for a group of four; unit prices sourced to "the eg.poly.edu website"; screws, wiring and buttons "fall under contingency"; the Arduino Mega is $22.99 "and it is an actual arduino board" |
| The VEX manual | Show it on the page if we can, link it otherwise |
| Fairness | FIRST Tech Challenge shown honestly as the one where students design their own robot. The problem is steps with no reasons, not instructions as such |
| Headline | "Robotics currently isn't hands on for everyone" |
| The line about LEGO | "Can you rebuild a LEGO set without the booklet" |
| Under "What HelpingHand changes" | "all students deserve the chance to have a foundation in robotics. we are not trying to replace competition robotics. Instead we target kits and curriculum", to be worded better, then "this is our first prototype aimed to solve this issue" |
| The method | "a small window that pops up when you click it and collapses when you close it" |
| VEX's prices | "to be confirmed" until someone reads them on VEX's site |
| Animation | Anime.js back, on this page only: numbers count up, the table arrives row by row, and one drawing plays "follow the steps" against "change one bar" |
| Order of work | All of it at once, then "commit to the branch named LZ-C5.2" |

**What the page is now.** The header (the final poster's Background, and the two numbers
about robotics teams by school poverty). "Few schools have it": three lead figures. "What
schools can buy today": the LEGO question, the drawing, VEX's manual, what researchers say,
the table, and a button that opens "How we compare". "What HelpingHand changes": Lingbo's
words, the poster's goal and two objectives, three columns. Then two closed blocks, "All the
figures" (the 18 figures that used to fill the page) and "Sources" (36 of them).

| | Before | Now |
|---|---|---|
| Height at 1440 px wide | 7,257 px | 5,502 px |
| Height at 390 px wide | 10,720 px | 11,134 px |
| Figures in view without opening anything | 22 | 4, and the table |

It is shorter on a laptop and not on a phone: the table becomes six cards there, one for
each option, and they are long. The first plan said "roughly half the height". The table and
the manual took back part of what the cut saved.

**The table's cells** are read from each maker's own pages, and each links to its page
(`src/data/compare.ts`). What could not be read says "To be confirmed": the VEX kit's price,
its ages and its add-on. `www.vexrobotics.com` answers 403 to the tools on this machine and
that block was not worked round. A search listing shows $1,284.99 for the kit; that number
is not on the page because nobody has read it at its source.

**Mechanics: 49 concepts.** The list is merged from seven public lists: Purdue SIGBots Wiki,
Game Manual 0, VEX's STEM Labs and Library, REV Robotics' build-system documentation,
Carnegie Mellon's *Introduction to Mechanisms*, Project Lead The Way's *Principles of
Engineering* outline, and FRCDesign.org. A concept earns up to three marks for an option:
explained (an official lesson or help page teaches it by name), built from steps (the
official instructions for a set robot have the student assemble it), made by the student
(official material asks them to draw or design their own). Every mark links to the page it
rests on, with that page's words (`src/data/ratings.ts`).

| Option | Explained | Built from steps | Made by the student |
|---|---|---|---|
| LEGO Education, Computer Science & AI kit | 0 | 4 | 1 |
| VEX V5 Competition Starter Kit | 39 | 17 | 22 |
| Makeblock mBot2 | 1 | 7 | 1 |
| Sphero BOLT+ | not checked | not checked | not checked |
| FIRST Tech Challenge | 31 | 0 | 21 |
| HelpingHand | 6 | 0 | 3, and 10 more marked * (WIP) |

**Read this before showing the table to anyone.** On mechanics VEX and FIRST are far ahead
of HelpingHand, and the page says so. Three of the seven lists are written around VEX and
FIRST parts, and about twenty of the concepts (drivetrains, lifts, launchers, pneumatics)
can never apply to a hand. Lingbo was told this would happen before choosing the method.
What the table shows in HelpingHand's favour is cost, and that its few concepts are ones the
student draws.

Marks were given generously to the others. A thin mention still earns "explained". For VEX
and FIRST, guidance on designing a custom robot counts as "made by the student" even where
no task is set, because competition teams do design their own robots. Some of FIRST's marks
rest on its 2021-22 Class Pack lesson guides, which are official PDFs that still open but
are not linked from a current page.

How the marks were checked: three look-ups read the makers' sites and reported each mark
with its address and quote. Then a script opened every address and looked for the quote:
129 of the 134 quoted marks were found on their pages. The other five are on VEX STEM Lab
pages (`education.vex.com`), which refuse this machine's requests; they were read through a
fetch tool by the look-up only. Ten more marks describe a picture in LEGO's and Makeblock's
build instructions and rest on the look-up's reading alone. LEGO's marks rest on the one
lesson of its 30 that opens without signing in. Sphero's lesson site is an app that did not
open, so its row says "not checked" and not "nothing found".

**HelpingHand's own marks** follow the star rule strictly. Explained: lever, links, four-bar,
joints, six-bar and double reverse four-bar, CAD, from Lesson 1 and the Simulator's steps.
Made by the student: links, joints and CAD, which Lesson 1 has them draw. Starred: torque and
speed, mechanical advantage, gear ratios, gear trains, the slider and link, turning one
motion into another, the lead screw, grippers, fasteners, 3D printing.

**What researchers say**, each sentence read in the paper itself: Alimisis (2021), Kaloti-Hallak,
Armoni and Ben-Ari (2019), Resnick and Rosenbaum (2013), and for the other side Kirschner,
Sweller and Clark (2006). No source counts how many kits are built from steps, and the page
says that.

**The VEX manual.** The page shows VEX's 215-page build instructions for this season's
starter robot in a frame, loaded from VEX's server when the visitor presses "Open the manual
here". The file's cover says "All Rights Reserved" and VEX's terms allow reuse "solely for
educational use", so no copy is in the repo. It is the one thing on the site loaded from
another site, and only on request. A phone gets the link alone. For a room with no network,
a copy sits beside the site in the offline zip, outside the published folder.

**The Kit.** A new section, "What it costs", holds the team's cost table as a real table
(the picture is `docs/cost-table-2026-11-24.png`), and "What is in the box" gains the battery
and the IMU.

**Motion.** Anime.js 4.5 is a dependency again, bundled into this page only (about 30 KB of
script; nothing is fetched from another site). It was taken out of the homepage on
2026-11-18 and stays out of it. This page breaks the theme's "one motion" rule on purpose,
at Lingbo's request; no other page does. With reduced motion, or with scripting off, the
page shows everything in its finished state, and with scripting off "How we compare" is an
ordinary section at the foot of the page.

Decided during the work, not by Lingbo:

- **The research is quoted in three short lines beside "the other side"**, not as a section
  of its own.
- **"What each one does well" is in the window**, not in the table: the rows were too tall.
- **The Simulator counts as teaching.** Its steps name the lever, the four-bar, the six-bar
  and the double reverse four-bar, so those are marked explained. Lingbo was told only
  "joints, links, one servo, a button and basic code" would be unstarred.
- **The page opens with the final poster's Background**, which now ends "having students
  follow a manual".
- **The lead sentence under "Few schools have it"** is new: "Most middle schools have no team
  in any engineering competition, robotics included."
- **Sources fold away too**, as a second closed block.
- **The colours of the linkage in the drawing** are the hand's: blue bars that swing, an
  amber rod.

Open, for Lingbo or the team:

- **The EG price list's address.** `manual.eg.poly.edu` refuses connections from this
  machine, so the cost table's source links to `eg.poly.edu` and says "NYU Tandon EG1004
  price list".
- **Three VEX cells** to read off VEX's site in a browser.
- **The cost table and the CAD disagree**: the table has two motor shields and six motors at
  $1.16; the CAD's Final v3 has three driver boards and a VEX 393 for the thumb's swing.
- **Arduino's own store lists the Mega 2560 Rev3 at $34.93** (24 Nov 2026), above the
  table's $22.99.

Checked: `npm run build` and the type check pass. In headless Chrome, 28 checks: the numbers
count up and end on their values; the table's rows and squares arrive; the robot's parts and
the linkage move; "How we compare" opens as a window, scrolls inside itself, holds 49 rows
and closes; the manual's frame points at VEX and closes; with reduced motion nothing is
hidden and nothing moves; no sideways scroll at 360, 390, 768, 1024, 1280 or 1440 px; on a
phone the table is cards and the window fits the screen. Pictures: `screenshots/problem-v2/`.

Not checked: on a real screen, by a person. The manual's frame was not loaded from VEX during
the checks.

### 2026-11-24: the final prototype poster's circuit and next steps

Lingbo: "using the final prototype poster update all graphics on the website which are out
of date". The poster is `Final Prototype Poster.png` in the repo folder, uploaded that day and
not in git. Each graphic on it was held against the site:

| On the final poster | On the site before | On the site now |
|---|---|---|
| Circuit diagram | The Kit, "Circuit": a dashed box that said "Image to come" | The diagram, redrawn (below) |
| Cost estimate table, where the earlier poster had product testing | The Kit, "Testing so far": the earlier poster's two-motor table | The testing table is gone. The cost table went onto The Kit the same day as "What it costs", built by another session with the rebuild of The Problem |
| Next steps: four numbered points, where the earlier poster had a dated timeline | Roadmap: empty on purpose since 2026-11-21 | The four points, in the poster's words |
| Three CAD pictures of the hand | The Kit's two 3D models and the hand on Home, all Final v3 since 2026-11-23 | No change. The poster's pictures are the same hand, Final v3 |
| The 18% / 42% panel and the $500 kit picture | 18% / 42% a row under Evidence since that morning, at Lingbo's ask; the $500 kit never shown, for want of a source | No change |
| Two numbered objectives | The Problem, "Our goal" | No change: same words |
| Logo, names, roles, tagline | Every page | No change: identical on both posters |
| A screenshot of the website | | It is the site |

**The circuit.** `src/components/CircuitDiagram.astro` is one inline drawing, used by
`src/pages/kit.astro`. It holds what the poster's diagram holds and nothing more: the list is
under [Theme](#theme), "Circuit, from the final poster". It is drawn in the site's colours with
square corners: navy for the Arduino, the battery and the shields' title bars, lime for the six
outputs, a dashed outline and a dashed wire for the proposed Wi-Fi module. A key under it names
the four kinds of wire. In a window under about 800 px wide the drawing keeps a readable size
and scrolls sideways inside its own frame, and a line under it says so; the page itself does
not scroll sideways (checked at 360, 390, 768, 820, 960, 1024, 1280 and 1440 px). The words beside it now name the parts on the poster: two motor shields on one I2C
bus, the IMU, the 7.2 V battery, the proposed Wi-Fi module.

**The Roadmap.** `src/pages/roadmap.astro` shows the poster's four next steps as numbered
points, the same block as the objectives on The Problem. It gives no dates, owners or detail,
because the poster gives none.

Decided here, not by Lingbo:

| Decision | Why | Not taken |
|---|---|---|
| The circuit is redrawn, not cut out of the poster picture | On the poster it is about 530 px wide, so it would blur at the page's width, and its green, purple and red are not the site's colours | The poster's picture as an image file |
| The testing table is removed, not kept beside the cost table | The final poster dropped it, and it tested two motors on a hand that now has six | Keeping it as a record of the first bench test. It is in the history at commit `7360977` |
| The poster's next steps go on the Roadmap page | The page has stood empty since Lingbo emptied it on 2026-11-21, and the final poster is the first place the team wrote its next steps down | Leaving the page empty until Lingbo writes a roadmap. To go back: `git checkout 7360977 -- src/pages/roadmap.astro` |
| The four steps are in the poster's exact words | They are the team's words | Rewording, for example "Scale the hand down by about half" |
| Two wire colours are not theme colours | Four kinds of wire need four colours a reader can tell apart, and sky is too pale on a light ground. Both are from the hand's palette: the link's orange for motor power, the middle segment's blue for signals | Telling the wires apart by dashes only |
| The words on the site are not changed | The ask was for graphics | See below |
| `.gitignore` now names `Final Prototype Poster.png` | The earlier poster is kept out of the public repo, and this one names the class and section too | Moving the file out of the repo folder |

The final poster also reworded three paragraphs, and the site still uses the earlier wording.
For Lingbo to decide:

| Paragraph | Earlier poster, used on the site | Final poster |
|---|---|---|
| Product, the end of it | "...one lesson at a time without following a finished kit." (Home, The Kit's header, the root `README.md`) | "...through a more interactive curriculum which connects concepts learned to real world applications." |
| Background, second sentence | "3D printers provide an affordable alternative that allows multiple students to print an unlimited number of parts." | "Furthermore, many existing robotics kits are uninspired, having students follow a manual." |
| Website | "...interactive lessons designed to allow teachers to assign and monitor student work, or alter the curriculum." | "...our proposed interactive lessons designed to allow teachers to assign and monitor student work while accessing lessons we created." |

Not checked, and one thing that disagrees:

- Nobody on the team has looked at the redrawn circuit. It was read off a picture 530 px wide.
- The poster's circuit and the CAD do not describe the same electronics. The poster has two
  motor shields and a 7.2 V VEX battery. Final v3's electronics plate in `~/workspace/SLDP CAD`
  is laid out for three separate L298N driver boards, a 9 V block and a 12 V jack. The site
  follows the poster on The Kit; the 3D model is the CAD's. One of the two has to change.
- The poster does not say which motor is which finger, and the wiring table at the top of
  `public/downloads/helpinghand_bench.ino` is still Lingbo's to fill in.
- Phone width was checked in headless Chrome only.

Pictures: `screenshots/poster-final/`. They were taken from a private build of this branch's
last commit plus these changes, so the page around the circuit is as it stood that noon.

### 2026-11-24: The Problem's figures, about robotics and not computer science

Lingbo: "I wnat the statistics for the problem to be more focused on robotics in general.
Right now the data is too CS skewed when our product is mainly targeted to robotics as a
whole".

Before, 10 of the page's 18 figures were about computer science: the header panel, two of
the three under "Where things stand", all four under "Access" and all three under
"Teachers". Now one of 22 is, and it is labelled as such.

| Part of the page | Before | Now |
|---|---|---|
| Header panel | Plan to study computer science in college: 18% without computer science classes at school, 42% with. | Schools with a team in engineering competitions such as robotics: 25% of the highest-poverty schools, 36% of the lowest-poverty. |
| Where things stand | 60% of high schools offer computer science; 37% of middle schools do; a FIRST Robotics Competition team's $24,250 season. | 35% of middle schools have a team in an engineering competition such as robotics (24% of elementary, 47% of high schools); 46% of high schools offer an engineering course (physics 82%, biology 97%); the $24,250 season, kept. |
| Access | Computer science by suburb, city and country, by school size, for Native American students, for young women. | A team in the largest schools against the smallest, 45% vs 20%; an engineering club in the lowest-poverty schools against the highest, 39% vs 26%; a team in rural, suburban and urban schools, 32 / 32 / 29%. |
| In class | Not on the page. | 42% of middle and high school students have used coding programs, robots or 3D printers in class, and 29% have built a circuit; 51% of middle school science classes take up engineering only a few times a year. |
| Cost | Four prices of robotics kits and teams. | Unchanged. |
| Teachers | Three figures about computer science teachers. | 3% of elementary teachers feel very well prepared to teach engineering (51% not adequately); 3 / 10 / 13% of elementary, middle and high school science teachers have taken a college engineering course; 14% of middle school science teachers feel very well prepared to teach developing solutions to an engineering problem. |
| Evidence | The meta-analysis of educational robotics; FIRST alumni. | Both kept. Added: students taught four or five technology topics such as robotics are 2.6 times more likely to want a STEM job. The poster's 18% / 42% is here now, as a row, labelled as about computer science. |
| What nobody counts | 16.9% of students at a high school with a robotics course, from 2013. | Kept. Added: 46% of eighth graders Proficient on the national test of technology and engineering literacy in 2018, a test that was retired in 2023; and a sentence that the school survey is from 2018 and the next was announced for 2027. |

What the new figures say that the old ones did not: for robotics teams and engineering
clubs, where a school is makes little difference (32 / 32 / 29%). Size and money do. So the
"Access" heading changed from "where you live and how big your school is" to "how big a
school is and how much money its families have".

Every new figure was read in its source on 2026-11-24, the document itself and not a
summary of it:

| Source | What was read | Figures |
|---|---|---|
| Horizon Research, *Report of the 2018 NSSME+* (December 2018; 1,273 schools, 7,600 teachers, nationally representative) | Tables 2.7, 2.38, 2.42, 4.4, 5.26, 7.7, 7.10, E-38 to E-40, and the text beside them | Every school, class and teacher figure. The table is named beside each one in `src/data/evidence.ts`. |
| Gallup and Walton Family Foundation, *Voices of Gen Z: Perspectives on STEM Education and Careers* (2023; 2,006 people aged 12 to 26) | The whole report, 8 pages | 42%, 29%, 81%, and 2.6 and 2.2 times. |
| NCES, *Condition of Education*, "Technology and Engineering Literacy" | The indicator, 4 pages | 46% Proficient in 2018. |
| National Assessment Governing Board, news release of 2023-08-04 | The release | The test was given in 2014 and 2018 and was voted off the schedule. |
| CADRE, project page for the 2027 NSSME+ | The page, which is marked as archived | The next survey was announced for 2027. Not checked: whether it is still funded. |

The cost figures, the two evidence figures that were kept, the 2013 figure and the poster's
figure were not opened again; they stand as checked in October and on 2026-11-17.

What to know before quoting these:

- **Most of them are from 2018.** That is the newest national survey that asks schools about
  engineering courses, clubs and competition teams. The page says so under the three lead
  figures and again under "What nobody counts".
- **The survey's question is "engineering competitions (e.g., Robotics)"**, so the page says
  "engineering competitions such as robotics". It is not a count of robotics teams alone.
- **The header's gap is 11 points with a standard error of about 5.** The quarters in between
  are 39% and 25%, so the richer half of schools is at 36 to 39% and the poorer half at 25%.
- **The teacher figures are about science teachers**, the ones the survey asked about
  engineering. Nobody surveys "robotics teachers".
- **Nothing replaces the old figure about young women** (34% of computer science students).
  No source opened gives a robotics figure by sex for schools. On the national test, girls
  outscored boys, 155 to 150; that is not on the page.

Decided during the work, not by Lingbo:

- **The header leads with robotics teams by school poverty.** It is the page's own headline,
  "still a privilege", as two numbers. Not taken: teams by school size (45% vs 20%, a wider
  gap, but about size and not money), and keeping the poster's figure on top.
- **The poster's 18% / 42% stays on the page**, as the last row under "Evidence", with the
  words "The figure on our poster. It is about computer science classes, not robotics." Not
  taken: removing it, which would leave the site without the poster's figure.
- **The computer science figures were taken off, not kept beside the new ones.** They are in
  git history and in the team's research doc.
- **A new section, "In class"**, for what students say they have done with their hands.
- **No section on the robotics industry or robotics jobs.** The page is about access at
  school. If Lingbo wants "why robotics matters" figures (robots installed, jobs), they need
  sources opened first.
- **The 2018 figures do not carry the "Older data" badge**; one sentence says their year and
  that nothing newer exists. Not taken: a badge on twelve rows.
- **In the code**, `pursuit` became `gap` and `older` became the list `uncounted`
  (`src/data/evidence.ts`); the style guide page, which shows the same panel, follows.
- **The team's research doc was not changed.** The new figures are not in it yet.

Checked: `npm run build` and the type check pass; The Problem at 1440 and 390 px wide with
nothing overlapping or running off the side; the same page served from the new offline zip,
with all 23 numbers on it. Pictures: `screenshots/problem-robotics/`, and The Problem's four
in `screenshots/rehearsal/`.

Not checked: on a real screen, and the fifteen outbound links by clicking them (the five new
addresses each answered when fetched).

### 2026-11-23: The Kit's models, Lesson 1's step models and the sketch's grip from Final v3

Lingbo, 2026-11-23: "update everything based on the CAD and summarize the changes on the
website". A few minutes before, in another session, the same thing in other words: "update
all models in the website with the new hand cad model". That session closed part way through
(its export ran the machine out of memory), and this entry is the work finished. The moving
hand was already Final v3: the entry below. This is everything else on the site that was
drawn from, or quoted, an older hand.

| What | Before | Now |
|---|---|---|
| The Kit, the hand | Hand v10, CAD of 17 Nov, lying flat, with a box on its back | Final v3, CAD of 22 Nov, standing up with the palm toward the visitor: `public/models/hand-final-v3.glb`, 1.7 MB |
| The Kit, one finger | Finger module v4, CAD of 11 Nov | The middle finger of Final v3: `public/models/finger-final-v3.glb`, 0.7 MB |
| The Kit, the numbers | M3 threaded rod; curl to 90°; module 30 × 282 mm; 31 × 24 × 13 cm; "CAD v10, 17 Nov 2026" | A lead screw; curl to 72°; module 33 × 291 mm; 32 × 26 × 11 cm lying flat with the thumb out; "CAD Final v3, 22 Nov 2026" |
| The Kit, the words | The thumb "bolts on"; the electronics "ride in a box"; M3 screws are "the only fasteners"; grey parts are "motors, the Arduino, screws" | The thumb "slides on"; the electronics "sit under one curved shell that is the back of the hand"; M3 screws are nearly all, with two #6-32 on the thumb's swing motor; grey parts are the screws and nuts, and the motors and boards are inside |
| Lesson 1, the five step models | Slices of Billy's older finger file, all one light blue, open where they were cut | The Final v3 finger cut at 66, 130.45, 188 and 244 mm from the rear of its housing, and whole; closed where they are cut; in the hand's colours |
| Lesson 1, two facts | "about 11 inches long (288 mm)"; a teacher note about STL slices in inches | "about 11.5 inches long (291 mm)"; a teacher note that says what the five models are now |
| The sketch's "close" positions | 72, 72, 45, 74: hand v11's grip | 78, 78, 91, 61: Final v3's grip, the same numbers the page sends |

The colours are the homepage's, part for part (`COLOURS` in `scripts/step_to_glb.py`, a
third copy of the table under [The hand on the homepage](#the-hand-on-the-homepage)), so the
hand looks the same on Home, on The Kit, in the lesson and on the two dashboard pages.

**Where the numbers come from.** The curl, the housing's width and the fasteners are from
`Final v1/README.md` in the CAD folder, which Final v3 is built on; the shell and the status
from `Final v3/README.md`; the lengths and the overall size were measured from
`Final v3/OPEN IN CAD/Final_v3.step` (the finger module runs from 0 to 291.0 mm, the whole
hand is 319 × 261 × 109 mm). The grip is `pinch` in the hand's data: fingers to 55°, thumb
swing 58°, thumb curl 72°, which are 78%, 61% and 91% of each motor's travel.

**How the export changed** (`scripts/step_to_glb.py`):

- It ran out of memory on this hand: past 7 GB in 40 seconds, which is what ended the
  earlier session. The cause: it turned every part upright one at a time, a part taken from
  the CAD file is still attached to the whole assembly, and copying it copies the assembly,
  65 MB a time over 156 parts. The geometry is now left as the CAD has it, and the model is
  stood up by one rotation written into the file. The whole export takes 6 seconds and half
  a gigabyte.
- `tidy()` rewrites the file the CAD kernel produces. The kernel writes a separate piece of
  mesh for every face (8,204 for the hand) with texture coordinates nothing uses, and writes
  four identical fingers four times. Joined, stripped and stored once, the hand went from
  3.4 MB to 1.7 MB and the finger from 1.2 MB to 0.7 MB, with the same shapes, names,
  colours and shading.
- `scripts/finger_steps.py` is new. It takes the same finger, cuts each solid at a plane
  across the finger, and writes the five step models. `scripts/stl_to_glb.py`, which made
  the old five, is kept and says at its top that it is the way back.

**Checked.** Each model file was read back by a separate script: the header and every
offset are right, no index points past its vertices, every normal is unit length, the hand
measures 261 × 319 × 109 mm with the fingertips highest and the palm side toward the
viewer, and the finger 291 mm. On the built site every model loads at 1440 and 390 px with
no script error and no sideways scroll; no page asks for a file that is missing; the 37
checks of "Test your code" and the 46 of the simulator pass, and the page's Close sends
78, 78, 91 and 61. The type check and the homepage check pass.

**Choices made without asking:**

| Chosen | Not taken |
|---|---|
| Lesson 1's step models were replaced too. On 2026-11-21 Lingbo said the lesson stays as it is; "everything" and "all models" were read as later and wider. | Leaving Billy's five models. They are in the history (`git show aace34e:public/models/lesson-1/01-base.glb`), and `scripts/stl_to_glb.py` writes them again. |
| The five cuts are placed so each picture still shows what Billy's step says: the rear of the housing with its mounting holes; the whole housing with the carriage and the start of the link; the base, the knuckle and the first pivots; both bars and the first two segments; the whole finger. | Cutting at Billy's own distances (68, 127, 188, 244 mm), which on this finger would cut the housing 3 mm short of its end. |
| The lesson's other words were left alone. It still calls the motor a servo. | Rewriting Billy's lesson to match the hand. That is the team's review. |
| The step models are in the hand's colours. | One light blue, as before: the parts are harder to tell apart. |
| "Finger drive" says "The motor turns a lead screw. No gears." | "A printed lead screw". The final carriage and lead screw were never uploaded; the CAD assumes actuator v3's carriage and the screw of 2026-11-17. |
| The boards, the motors and the screws under the shell are left out of the hand's model. | Drawing them. They cannot be seen and they add to the file. |
| The hand is meshed to 0.3 mm, the finger and the step models to 0.12 mm. | Finer. Nothing shows at the sizes the page draws them. |
| The sketch's `closeAt` numbers were changed, in a file Lingbo may already have downloaded. | Leaving the sketch on hand v11's grip while the page sends Final v3's. |

**Not done, and not verified:**

- Seen in headless Chrome only: no real browser, no real phone.
- Billy has not seen the new step models, and nobody has read the lesson against them but
  Claude.
- Final v3 is not printed, and no real part was measured.
- The sketch is still not compiled and has still not met the hand.

### 2026-11-23: the hand from Final v3, and four fingers that hop into one

Two asks from Lingbo on 2026-11-23: "use the updated CAD (final v3) for the website
animations", and, while that was being done, "i dont like the animation connecting the four
into one finger can you improve it using any animation you find interesting at anime.js".

**The hand.** Everything that draws the moving hand now draws Final v3, the hand the CAD
session built on 2026-11-22 round Lingbo's final motor housing: the scroll story and the
finger beside "The kit" on the homepage, "Test your code", and the simulator's sixth step.
They share one export, so they changed together. What a visitor sees that is different:

| | Hand v11, until now | Final v3 |
|---|---|---|
| Finger curl | 0 to 53.5° on 18 mm of carriage travel | 0 to 72.4° on 17.8 mm |
| Finger linkage | Finger v5, the long arm | Finger v4's, on the final housing and Lingbo's final base; the link runs 10° downhill to the carriage |
| Knuckle | 14.5 mm above the screw's line | 6.0 mm above it |
| Finger housing | 124.1 mm long, 30 wide | 130.45 mm long, 33.2 wide, with the lead windows in its sides |
| Back of the hand | A two-level electronics box, 69 mm deep | One curved shell, 36 mm deep at the wrist and 15 at the knuckles, on a plate |
| Rear of the palm | A wiring bay in the palm print | A screw-on end cap |
| Pinch the story opens on | Fingers 40°, thumb swing 70°, curl 36° | Fingers 55°, thumb swing 58°, curl 72° |
| Size, flat | 318 × 261 × 142 mm | 319 × 261 × 109 mm |

The thumb is the same unit, and its module differs only by a hole in its floor for the
motor's wire. The story's moves, its views and its timing are unchanged apart from the two
things below.

**Four become one.** Until now the three other fingers slid sideways onto the middle one as
whole lines. Now the four loosened fingers are treated as what they are at that moment, a
grid of parts four across and eight deep, and the move runs through the grid as a wave: from
the fingertips back to the housings, row after row, and in each row the middle finger's two
neighbours a beat before the finger beyond them. Each part hops over onto the same part of
the middle finger: up out of its line, across in an arc, one whole turn about the finger's
length on the way, and down. The part it lands on swells for a beat. The two neighbours'
parts meet over the middle finger as a V, row after row.

What was taken from Anime.js, read on animejs.com that day (version 4): its staggered grid,
where one animation runs through a grid of things with a delay that grows from a chosen
point (`stagger(200, { grid: [13, 13], from: 'center' })`, each dot's scale going from 1.1 to
0.75), and its sprung landing. The library itself is not used: the story still follows the
scroll through its own list of moves, which is why Anime.js was taken out on 2026-11-18.

Decided during the work, not by Lingbo:

- **Which animation.** The staggered grid, because four fingers of eight parts already are a
  grid. Not taken: Anime.js's path-following (each finger carried along a drawn curve), its
  shape morph (which needs outlines, not solid parts), and its random scatter (too close to
  the coming apart at the end of the story).
- **The wave starts at the fingertips,** the end nearest the visitor, and travels away. Not
  taken: from the middle of each finger outward, which closes both ends at once and is over
  sooner.
- **Each part makes one whole turn.** It has to end exactly as its twin lies, so the turn is
  a whole one or none. None is calmer and reads as sliding again.
- **The swell is on the part that stays,** 16 % for the neighbours' landing and 11 % for the
  far finger's. A bounce on the arriving parts would carry them through each other.
- **The move takes the same 650 steps of the scroll** as the slide did, so nothing after it
  moved.
- **A module now comes 136 mm out of its socket, not 130** (`PULL`). The new housing is longer
  and its socket is 130 mm deep, so at 130 the module would only just have left. The CAD
  checks a module pulled out as far as 130 mm; past that all of it is ahead of the palm.
- **The end cap, the electronics plate and the shell are drawn as part of the palm,** in the
  palm's navy, and stay on it when the hand comes apart. The boards under the shell are left
  out, as the boards in the box were.
- **The simulator's 3D finger is framed 14 mm higher and a little tighter,** because the
  finger now curls further and its tip came within 3 mm of the frame's top.
- **The Kit page is not touched.** Lingbo asked for the animations. Its two models and its
  numbers are still hand v10's: see [For the team to decide](#for-the-team-to-decide).
- **Lingbo had said the scroll story was not to change until they came back to it.** The
  second ask is read as that.

**Found on the way, and fixed.** With the new palm, "Test your code" drew a dark triangle
and thin streaks on the palm's top. The hand's data was right. The view those two dashboard
pages share (`src/scripts/hand/view.ts`) worked out which part is in front in a way that is
exact only at a triangle's corners, and Final v3's palm top is one plain face cut into
twelve large triangles: the first face large enough for the parts under it to show through
its middle. One term of that view's shader changed. The homepage's own view never had the
fault.

Checked: `scripts/hand_motion.py --check` puts every exported part within 0.04 mm of the CAD
in five poses, and `--check-path` finds nothing touching in 34 poses on the way into the
pinch, with the two tips meeting by 1.76 mm³ at the pinch. The simulator finds all nine of
the finger's pins in the new tables, each to under a thousandth of a mm. The build and the
type check pass. The story was filmed at 22 moments at 1440 and 390 px wide, and the
simulator, "Test your code" and the finger beside "The kit" were opened, with no script
errors. The pictures are in `screenshots/hand-final-v3/`. The rehearsal pictures and the
offline copy were made again from this work.

Not checked: on a real screen, and in motion. The hop was judged from eighteen still frames.
The scratch checks of 2026-11-21 for the simulator (46) and "Test your code" (37) were not
run again: they are not in the repo.

### 2026-11-21: the hand's colours as one palette

Lingbo: "can you update the animation to change the colors to be more cohesive reference some
color theory and design theory". The colours before were one for every joint, as Lingbo had
asked on 2026-11-19, but eight unrelated hues at full strength: teal, pink, navy, coral,
yellow, violet, orange, sky. Nothing tied them to each other or to the site.

What stays, because Lingbo asked for it earlier: every finger is coloured alike, the colour
changes at every joint, and when the trace lights a link a visitor with no training can
tell it from its neighbours. The motion is untouched.

What changed, and the idea behind each choice:

| Choice | The idea it rests on |
|---|---|
| Two colour families, not eight colours. Blues for the three segments, warm colours for the four parts that pass the motion along. | A complementary scheme: blue and orange sit opposite each other on the colour wheel, so each makes the other look clearer, and two hues read as one decision where eight read as none. Itten lists this "complementary contrast" and the "cold-warm contrast" among his seven colour contrasts (*The Art of Color*, 1961). |
| Parts with the same job share a family: what swings is blue, what carries the motion is warm. | The Gestalt law of similarity: things that look alike are read as belonging together. The colour now says what a part does, and the simulator uses the same code, so a rod is warm there too. |
| Inside a family the parts differ by lightness, in even steps, dark at the housing and light at the fingertip. | Itten's "light-dark contrast", and the practice from map-making of ordering a ramp by lightness so it reads as a sequence (Brewer's ColorBrewer schemes; two such ramps in opposite hues is her "diverging" scheme). The steps were set in OKLCH, a colour space built so that equal numbers look like equal steps (Ottosson, 2020): each is 0.11 to 0.18 of lightness. |
| The blues run from the brand's navy to the brand's sky. | The palette is anchored on the two colours the whole site is already made of (navy at hue 262, sky at hue 222), so the hand belongs to the page it sits on. |
| A navy palm, blue-grey housings, and the strong colours kept for the small moving parts. | Figure and ground: quiet large areas, strong small ones, so the eye goes to what moves. It is also the 60-30-10 habit of interior and graphic design (a dominant colour, a second, an accent), and Itten's "contrast of extension": a bright warm colour needs far less area than a blue to balance it (he gives orange to blue as about 1 to 2). |
| Any two parts that touch differ by a family or by a full step of lightness. | Checked by number, not by eye: every touching pair is at least 0.11 apart in OKLab, and stays so when the colours are passed through a model of red-green colour blindness (Machado, Oliveira and Fernandes, 2009). Blue against orange is the pair that red-green colour blindness leaves most intact. |

The numbers are in the table under [The hand on the homepage](#the-hand-on-the-homepage).

Where it applies: the homepage story, "Test your code", and the simulator, both its drawings
and its 3D finger. In the simulator's drawings the bars that swing are now blues and the rods
are amber and gold, and each bar has a faint navy line under it, because gold and sky are
light colours on a pale stage.

Decided during the work, not by Lingbo:

- **Two families, with warm for the parts that carry the motion.** Not taken: a single family
  of blues with one orange accent, which is calmer still but makes seven links hard to tell
  apart; and a three-family set, which starts to read as a rainbow again.
- **The housings went from teal to blue-grey.** They are the largest coloured parts after the
  palm, and a strong colour there competed with the fingers.
- **The link is warm, not navy.** It carries the motion, and navy made it merge with the palm.
- **Left as they were:** the finger beside "The kit" on the homepage (sky, lime and white on
  its navy band), the logo the parts gather into (navy and sky), the pale parts down the
  page, and the two models on The Kit page, which are exported with their own colours and are
  due to be exported again from the new CAD.
- **The colour names in the simulator's code are now the parts' jobs** (`SEGMENT_1`, `BAR_1`,
  and so on), not colour words, so they stay true if the colours change again.

Checked: the homepage's scripts parse and its data block is unchanged; the story was filmed
at twelve moments at 1440 and 390 px wide with no script errors; the simulator's 46 checks
and the 37 for "Test your code" pass; the type check is clean. The pictures are in
`screenshots/hand-latest/`: `colours-1440.png` is before above after, and `palette.png` is
the two sets as swatches.

Not checked: on a real screen. Colours were judged from headless Chrome's pictures.

### 2026-11-21: the simulator linked from Lesson 1's row

Lingbo: "Implement the simulator for lesson 1 as described". Claude read that as the one
piece of the agreed plan that was still missing: the simulator "also linked from Lesson 1's
row" on the student dashboard. The simulator itself was already built and pushed. If Lingbo
meant more than the link, for example the simulator inside Lesson 1's own pages, that is
not done.

Under Lesson 1's three parts on the student dashboard there is now one line: "Try Lesson 1 in
the simulator", a "Demo" badge, and "Six steps, from a see-saw to the finger of the hand."
The "Simulator" section lower on the same page stays.

Decided during the work, not by Lingbo: Lesson 1's own pages are not touched, because Lingbo
said on the same day that Lesson 1 keeps everything it has. Not taken: a link from the
lesson's overview page, which would send a visitor who is not signed in to the sign-in page.

Checked: the build, every link the built pages ask for, the simulator's 46 checks, and the
student dashboard at 390, 768, 1024 and 1440 px wide with nothing scrolling sideways.
Pictures are in `screenshots/simulator-link/`.

### 2026-11-21: the simulator, six steps from a see-saw to the finger

Lingbo: "Our sim would be more like motion gen where we walk students through the concepts
they are taught for example for the finger 1 lesson we would emphasize see saws and how
linking them can bring us four bars six bars and dr4bs. Connecting them allows thier movement
to go cyclically and have them go through guided lessons like these." It goes on the student
portal. Agreed the same evening: flat, six steps, each with one thing to drag, a Play button,
a sentence on what to notice and one question; no free "build any linkage" editor before
Dec 1; the sixth step shows "how it is implemented into the finger of our hand", as "a
combination of steps illustrating each linkage and how the linkages before effect its
movement". How it is built is under [Simulator](#simulator).

The six steps: a see-saw; two see-saws joined by a rod; a four-bar with a crank that goes all
the way round; a six-bar; a double reverse four-bar; the finger of the hand.

Decided during the work, not by Lingbo:

- **All six steps are built.** The agreement let steps 4 and 5 wait if time ran short. It did
  not.
- **"motion gen" is read as the MotionGen linkage app, and "dr4b" as a double reverse
  four-bar.** Lingbo has not confirmed either reading.
- **Every word on the page is Claude's:** the titles, the two sentences of each step, "What to
  notice", the questions and their three answers. Lingbo has not read them.
- **The bars take the colours of the finger's links on the homepage:** coral, yellow, violet,
  orange, sky. By the last step each colour has already done the same job in an earlier one.
- **The finger in step 6 is the real one.** The CAD's tables say where each link is, not which
  link is pinned to which. The page knows the nine pairs and finds each pin from the tables
  as the one point that stays put on both links, so the drawing follows the CAD when it
  changes. With hand v11 every pin fits to under a thousandth of a millimetre. Not taken: a
  finger drawn by eye.
- **Step 6 has four stages:** the push (carriage, link, first segment: the see-saw), the first
  loop (frame, first segment, bar, middle segment: a four-bar), the second loop (first
  segment, middle segment, bar, fingertip: a second four-bar, which makes a six-bar), and all
  of it. Under the drawing the same finger from the CAD moves in 3D, with the same links lit.
- **Step 4's six-bar is a plain one,** two four-bars sharing the rocking bar. It is not the
  finger's own chain; step 6 is.
- **Step 5 sets the upper stage to fold the opposite way by rule.** A real double reverse
  four-bar does it with gears or a link, and the page does not draw those.
- **A wrong answer can be tried again, and nothing is saved.** A reload starts from step 1.

Checked in headless Chrome on the built site, 46 checks, all passing: for each of the six
steps, the machine, its words and its question appear; nothing is drawn outside the stage;
the slider and a drag on the stage both move it; Play moves it and Pause holds it; a wrong
answer is not counted and the right one is. Also: the finger's four stages differ; its three
angles grow from joint to joint (53°, 80°, 116° at full travel); Back and Next; no script
errors; nothing scrolls sideways at 390, 768 or 1024 px. Separately, each machine was swept
through its whole range: no bar changes length, and dragging the handle gives back the
position it was drawn at. Pictures are in `screenshots/simulator/`.

Not checked: by hand, in a real browser, with a real finger or mouse on the stage.

### 2026-11-21: "Test your code", the hand driven from the browser

Lingbo asked for "an UI connected to the arduino so the user can control the hand movement
through a computer interface", as part of the site, on the student portal, "a bit more
technical and cooler": sliders, the gyroscope's data printed, and "a sim hand moving the
same", "very minimalist", marked as a demo "as it is very raw and incomplete". The details
were settled question by question the same evening. How it works was a section of this
file, "Test your code", until the page was removed on 2026-11-29 (the entry of that date);
commit `891c1a6` still has the section.

What Lingbo decided:

- The page talks to the Arduino straight from Chrome over the USB cable. Nothing is installed.
- The page is laid out for the whole hand. The prototype has four motors (index, middle,
  thumb curl, thumb swing); the ring and the pinky are commented out in the sketch "and
  nothing else".
- The hand senses nothing, so the board guesses where each finger is from how long it has run
  its motor. Reset lets the user nudge each finger open by hand, then calls that zero.
- Turning the whole hand past an angle closes it. The page decides that, not the board.
- Two buttons on the hand close and open it with no computer; both together stop it.
- No motor is driven above 175 of 255.
- Hardware: an Arduino Mega, two Adafruit motor shields on SDA and SCL, a VEX battery.

Decided during the work, not by Lingbo:

- **The board keeps the guess, the page draws it.** The sketch counts the run time and reports
  twenty times a second; the on-screen hand shows what the board reports. Not taken: the page
  keeping its own count, which the buttons on the hand would put out of step.
- **The ring and pinky sliders stay and move the hand on screen only.** A pretend board in the
  page covers every motor the real board does not have. Not taken: hiding or greying them,
  which Lingbo ruled out for the page.
- **"Close" is the grip the CAD checks**, not every motor to its end: fingers 78%, thumb curl
  91%, thumb swing 61% with Final v3 (72, 45 and 74 with hand v11, until 2026-11-23). The page
  works them out from the hand's data; the sketch holds them as numbers, in `closeAt`, and
  they have to be changed by hand when the CAD's grip changes. At 100% everywhere the fingers and the thumb would be
  driven into each other. The sketch's close button uses the same numbers.
- **The tilt is read from the direction of gravity**, compared with the direction when the
  hand was called level (at connect, or with "Set level"). That works however the sensor is
  mounted. The on-screen hand tilts with it and assumes the sensor's axes are the hand's:
  fingertips, thumb side, out of the palm. That needs checking once the sensor is on the hand.
- **A nudge stops 0.3 s after the page stops asking for it**, so a closed tab or a pulled
  cable cannot leave a motor running. No motor runs longer than 4 s in one go.
- **The times from open to closed are first guesses:** 3 s a finger, 2.5 s the thumb's curl,
  1.5 s its swing. Which shield port each motor is on is a guess too. Both are in the table
  at the top of the sketch.
- **The sensor is taken to be an MPU-6050.** Lingbo has not named the part.
- **Esc stops the hand**, as well as the Stop button.
- **The readout shows at most two "P" and two "G" lines a second**, and none while nothing in
  them changes; "Every line" shows all forty.
- **The hand's data is served a second time, as `/hand-data.js`,** built from the homepage's
  own block, so inner pages can draw the hand. It adds 1.3 MB to the site.
- **Billy's unused finger video is deleted and the type check is installed**, both agreed with
  Lingbo earlier that day.

Checked in headless Chrome on the built site, 37 checks, all passing: the hand loads and
draws; a slider moves its motor at a steady speed and it arrives; Close, Stop, Esc; Reset with
and without a hand; the tilt rule with the pretend sensor and with the board's; connecting at
115200 baud to a stand-in board that restarts first, as an Arduino does; only the board's own
motors are sent down the cable and only they can be nudged; a held nudge is repeated and
ends once; Disconnect, a pulled cable, and a board that never answers; no script errors;
nothing scrolls sideways at 390, 768 or 1024 px. `npm run check` is clean and every link the
built pages ask for exists. Pictures are in `screenshots/test-your-code/`.

Not checked: the sketch has never been compiled or run, and the page has never talked to a
real serial port. See [Not checked yet](#not-checked-yet).

### 2026-11-21: the Roadmap emptied, the pages to review listed, the site merged

Lingbo went through what is done and what is left, and asked for three things.

- **The Roadmap page is empty.** "Roadmap page should be empty right now I will add it in
  later." It keeps its place in the nav and the footer and shows its title, "Coming soon" and
  one line: "Nothing here yet. The roadmap will be added to this page." The four phases and
  the table of what is live are in the history: `src/pages/roadmap.astro` at commit `5d5da49`.
- **The root `README.md` says which pages still need review and updating**, because that is
  the file GitHub shows first. Lesson 1 keeps its label, "Draft · under team review", as it
  is.
- **The branch is merged into `main`**, as pull request 6, with its changes summed up there
  as a list.

Decided during the work, not by Lingbo:

- The strip on both dashboards ended with a link, "Real accounts are on the roadmap". It now
  reads "There are no real accounts yet." and links nowhere. Not taken: a link to an empty
  page.
- The empty page says in words that it is empty. Not taken: a title with nothing under it,
  which reads as a broken page.
- The root README no longer says the plans "are described on the site's Roadmap page".

What Lingbo settled the same day, and what is not acted on yet:

- Both hands on the site are out of date. New motor housings arrive on 2026-11-22, and Home
  and The Kit are exported again from them.
- The scroll story is not to change for now. Lingbo will come back to it.
- On Dec 1 the site runs locally on Lingbo's Mac, in Chrome.
- Clarence's simulator stays out. The team builds its own, "more like motion gen": guided
  lessons that walk a student through the concepts of a lesson. For Lesson 1: see-saws, and
  how linking them gives four-bars, six-bars and "dr4bs" (read here as double reverse
  four-bars). It goes on the student dashboard.
- A page on the student dashboard is to control the real hand from the browser: sliders, a
  printout of gyroscope data, and a simulated hand that moves the same way, "very minimalist".
  The prototype has four motors, each a DC motor through a driver board: two fingers, the
  thumb and the thumb's joint. The other fingers are stand-ins. Lingbo owns the Arduino side.
  The details are still being talked through.
- The last day for a teammate's file is Wednesday 2026-11-25.
- The homepage stage stays light. Billy's unused finger video is to be deleted. The type
  check is to be installed and run. None of the three is done.

Checked on 2026-11-21 before the merge: the site builds from a clean copy of the tracked
files with `npm ci` and `npm run build`, which is what the new publishing step runs, and that
build is file for file the same as the one on the build machine; every link and file the
built pages ask for exists; the Roadmap page was looked at at 1440 and 390 px wide. The
pictures are in `screenshots/roadmap-empty/`.

### 2026-11-19: every finger the same, a colour for each joint

Lingbo: make each finger the same colour, and change up the joint colours.

| | Before | Now |
|---|---|---|
| The fingers | Each finger one colour of its own: coral, yellow, teal, violet. | All four alike. The colours change along the finger: teal housing, pink carriage, navy link, coral, yellow, violet and orange for the two segments and their bars, sky fingertip. |
| The thumb | Pink. | The same colours as a finger, part for part. |
| "See what moves." | Each link lit in one of seven colours picked for the trace. | Each link gets its own colour back: the trace reads the same table. |

It is in branch `LZ-C5.2`, not in `main`. Only colours changed, so the story's moves, its
rules and its framing are as checked in the entry below. The homepage was run again in
headless Chrome: no script errors, the rules pass over all 2,601 steps, and it does not
scroll sideways at 390, 1024 or 1440 px.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The housing is teal, the colour of the finger that stayed in the last scheme. | Navy, which merges with the palm, or white, which is lost on the white stage. |
| The trace uses the finger's own colours. | Keep a second set of seven colours for the trace, which would no longer match the finger. |
| With every finger alike, four-to-one is told by the motion alone. | Keep one finger a different colour so it can be followed. |

### 2026-11-19: a colour for each finger, and four fingers that close into one

Two notes from Lingbo on the entry below: the colours do not look good, make them more fun;
and the change from the hand to the one finger, four fingers to one, is still off.

| | Before | Now |
|---|---|---|
| The hand's colours | The poster's: sky housings, navy palm, white segments, lime fingertips. | A colour for each finger (coral, yellow, teal, violet), a pink thumb, a navy palm, white segments. |
| Four fingers to one | The other three drifted part of the way toward the middle one and faded, while the view was already turning. Half-faded parts lay over one another. | The other three slide all the way onto the middle one, its neighbours first, and each is gone the moment it lies on it. Nothing is ever half-faded. The view comes in on the one that stays. |
| The view's turn | Roll, lean and bank each on its own timing, so the finger wobbled through odd angles. It began before the fingers had closed. | One turn of 111° about one line, the shortest way. It begins only when one finger is left. |

Each finger having its own colour is also what makes four-to-one easy to follow: the teal
one is the one that stays. Four schemes were drawn side by side
(`screenshots/hand-latest/colour-schemes-compared.png`): this one, one in pink, yellow and
cyan, one in orange and teal, and this one on a white palm.

It is in branch `LZ-C5.2`, not in `main`.

Checked in headless Chrome: every step of the story, 2,601 of them, keeps the six rules, the
last now including that the view does not turn until the fingers have closed; 400 random
jumps agree with scrolling; at 1440 x 900, 1100 x 1000, 1024 x 768 and 390 x 844 the hand
keeps at least 36 px clear through this passage; the build passes with no script errors and
no sideways scroll from 360 to 1440 px. Not checked: a real wheel, trackpad, finger or phone.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The palm stays navy, so the hand still belongs to the site. | A coloured palm, which fought with the fingers. |
| The trace's seven colours and the mark's two are unchanged. | Recolour them to match. |
| The finger beside "The kit" stays sky, lime and white on its navy stage. | The teal of the story's finger. Say so if they should match. |

### 2026-11-19: the poster's colours, a larger hand, a calmer second scene, fingers dropped in, the mark at the end

Five more notes from Lingbo on the entry below:

1. Change the hand's colours to something better looking, and make the hand bigger.
2. At the end of the fourth animation the pieces should spell out the H logo.
3. In the fourth animation the fingers pass through the palm again. They should look dropped
   into it.
4. The second animation looks clunky. Research it and come back with a new one.

| | Before | Now |
|---|---|---|
| The hand's colours | The CAD's: amber housings, a steel-blue palm, navy links, orange fingertips. | The poster's: sky housings, a navy palm and bars, white segments, lime fingertips. The same family as the finger beside "The kit". |
| The hand's size | As first framed. | A tenth larger on a wide stage. Unchanged on a squarer stage and on a phone, where it already fills its place. |
| Build one finger. | Modules slid out, fingers flew apart with a spring and a tumble, three slid sideways onto the middle one, it was rebuilt, and the view turned it once round. | One move of the view and nothing spins. The fingers rise together, loosen into tidy lines of parts, three drift in and fade, the view glides to the middle one, and it is built link by link. |
| The return, in "Try your own design." | The hand came back with one module out, and it slid in as the palm faded in round it. | The hand comes back with all four fingers held above their sockets, clear of the palm. They drop in one after another, land, lift a hair and settle. |
| The very end | The parts spread over the stage and turned pale sky. | The parts gather into the HandiWorks mark and take its colours, and the mark's own shape comes up behind them. |
| The scroll | 7.7 screens. | 7.8 screens. |

What the research said about the second scene, and what was taken from it:

- Guides to scroll-driven 3D say gradual moves read well and twisting or spinning does not,
  and that the camera should move once and stay on the subject. The full turn of the module
  and the tumbling parts are gone, and the view makes one move.
- Guides to exploded views give each part a single line to travel, let the outer parts leave
  first so nothing crosses, and send a part that sits inside another out a different way.
  `LINE` does that: the carriage and its link lift out of the housing, everything else goes
  along the finger.
- Motion-design guides say to ease out on arrival and to let each move start before the
  last has finished. The finger is built that way, carriage first, with no spring: a spring
  tied to the scroll shudders when the scroll is slow.

Four colour schemes were drawn side by side before choosing. White housings and a pale palm
both lost their outline on the white stage. Navy, sky, white and orange was the other one
that held; lime was chosen over orange because it is the poster's.

It is in branch `LZ-C5.2`, not in `main`.

Checked in headless Chrome:

- Every step of the story, 2,601 of them: the six rules under
  [The hand on the homepage](#the-hand-on-the-homepage) all hold. The first run found the
  palm starting back 80 steps before the last module was clear, which is the passing
  through Lingbo had seen; it now waits.
- 400 random jumps in the scroll give the same hand as scrolling there.
- At 1440 x 900, 1100 x 1000, 1024 x 768 and 390 x 844, the hand and its parts keep at least
  20 px clear of the caption, the nav and the edges of the stage from the first frame to
  the mark.
- The build passes, the homepage has no script errors, and it does not scroll sideways from
  360 to 1440 px.

Not checked: how it feels under a real wheel, trackpad or finger, and how fast it runs on a
real phone.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The mark's own shape comes up behind the parts as they arrive. Forty parts alone, many of them thin rods, left the shape too open to read as the logo. | The parts alone. |
| A part is drawn the size of its cell in the mark, so the palm shrinks and a pin grows. | Parts at their own sizes, which cannot fill the shapes evenly. |
| The fingers are held 45 mm clear of the palm before they drop, so the gap shows. | Held just clear, 6 mm, which looks as if they are already in. |
| The larger hand is drawn only where the stage has room. | A tenth larger everywhere, which ran the thumb off a narrow stage. |
| In parts, and as the mark, the hand is the size it was. | Larger there too, which did not fit. |

Sources for the research: [Scroll-triggered animations: a guide to design and performance](https://www.draftly.space/blog/product/scroll-triggered-animation-guide),
[Prompting immersive scroll storytelling](https://williamspurlock.com/blog/scroll-storytelling-playbook-motion-conversion/),
[Three scroll-driven 3D scene patterns for product pages](https://contra.com/community/RJ1v7lWn-three-scroll-driven-3-d-scene-patterns-for),
[Exploded view animation in code](https://dev.to/mohd_yusufkhan_6c2088c04/exploded-view-animation-in-code-make-how-it-works-explainer-reels-51bd),
[5 stage exploded view animation workflow](https://rendimension.com/blog/exploded-view-animation/),
[Motion design principles explained](https://madegooddesigns.com/motion-design-principles/).

### 2026-11-19: fingers taken apart and one rebuilt, a colour per link, tumbling pieces, parts down the whole page

Five notes from Lingbo on the entry below:

1. The fingers should be taken apart and then rebuilt into one.
2. The highlighted joints should be different colours, so someone who is not technical sees
   the difference, and it should look good.
3. More explosion: the pieces should rotate.
4. Portions of the page are missing the parts.
5. Every page is missing the teammates' contact details, and "Talk to us" still has one
   address.

| | Before | Now |
|---|---|---|
| Build one finger. | Four modules slid out, then the view went to one. | Four modules slide out, the four fingers come apart into their parts, the other three slide onto the middle one and are gone, and that finger is built again part by part. Then the view goes to it. |
| See what moves. | Each link turned navy in turn. | Each link takes its own colour: orange, navy, sky, yellow, green, violet, coral. |
| The coming apart | Pieces turned by a few degrees. | Pieces tumble as they fly. Small ones go round more than once; the palm and the modules lean. A slightly deeper draw-in first, and a slightly wider spread. |
| The rest of the homepage | 39 parts, only where there was clear space, so long stretches had none and a phone had 14. | A part to every cell of a grid down the whole page: 96 at 1440 px, 72 on a phone. The words, lists and tables sit on white and the panels are solid, so content covers the parts cleanly. |
| The scroll | 7.1 screens. | 7.7 screens, for the fingers coming apart and being rebuilt. |

On note 5: the site already had all four addresses in every footer and in "Talk to us",
committed on 2026-11-18 and 2026-11-19, and the build of 2026-11-19 shows them on all 21
pages that have a footer. What was out of date was the set of review pictures in
`screenshots/rehearsal/`, taken on the morning of 2026-11-18 before any address was added.
They were taken again on 2026-11-19 at 13:37.

It is in branch `LZ-C5.2`, not in `main`.

Checked in headless Chrome:

- Every step of the story, 2,561 of them: the six rules under
  [The hand on the homepage](#the-hand-on-the-homepage) all hold.
- 400 random jumps in the scroll give the same hand as scrolling there.
- At 1440 x 900, 1100 x 1000, 1024 x 768 and 390 x 844, the hand and its parts keep at least
  26 px clear of the caption, the nav and the edges of the stage through "Build one
  finger." and after the coming apart has settled.
- The build passes, the homepage has no script errors, and it does not scroll sideways at
  390, 1024 or 1440 px with the parts laid.

Not checked: how it feels under a real wheel, trackpad or finger, and how fast it runs on a
real phone, which now draws 72 small pictures behind the page.

Decided during that work:

| Decision | Option not taken |
|---|---|
| "The first animation" is read as the one under "Build one finger.", where the caption says to assemble the links. The opening hand is as it was. | Take the fingers apart in the very first scene, before the hand has been shown whole. |
| The other three fingers' parts slide onto the middle finger's and fade, so the four become one. | Let the other three simply fade where they are. |
| The trace's seven colours go beyond the poster's palette. They are only in the trace. | Three poster colours used in turn, which leaves neighbours hard to tell apart. |
| No legend naming the seven links. | A row of seven named colour chips under the caption. Say so if wanted. |
| Content covers the parts: text sits on white. So parts lie everywhere and show in the gaps. | Parts only in clear space, which is what left portions of the page without any. |

### 2026-11-19: no turn round the hand, four modules out, a played burst, litter kept clear

Four notes from Lingbo on the entry below:

1. The explosion at the end is a bit off. Look at a reference such as Anime.js for ways to
   improve it.
2. There should be no full turn round the hand at the start. The angle it is seen at is good.
3. Pulling the finger out passes it through the palm. Try pulling out each module and
   focusing in on one.
4. The parts scattered down the page should not overlap any table or text.

| | At midday | Now |
|---|---|---|
| HelpingHand | The view went once round the flat hand. | No turn. The hand is seen from in front of the fingertips, a little to one side, and comes square on as it opens. |
| Build one finger. | One module slid out while the palm moved back at the same time, so the palm passed through it. | All four modules slide out first, the outer two first. Only when every one is clear does the rest of the hand move back, and the view goes to the middle module. |
| The coming apart | Tied to the scroll: as fast or slow as the visitor scrolled. Every part left at once along its own line. | Played in a second and a quarter once the scroll reaches it. Two stages: the assemblies part, then their parts. Sprung, with a small draw in first. |
| The spread at the end | Parts over the whole stage, some behind the caption. Yellow parts passed through green on the way to sky. | Parts only to the right of the caption. They lose their colour first, then take the sky's. |
| The rest of the homepage | Parts behind text and showing through the table. | Parts only where there is room, at least 18 px from any text, table, panel or button. |
| The scroll | 6.9 screens. | 7.1 screens. |

What the references said, and what was taken from them:

- Anime.js keeps two kinds of scroll animation apart: one tied to the scroll position, and
  one that plays by itself once a threshold is crossed. An explosion tied to the scroll can
  never be sudden, so this one now plays.
- Anime.js staggers a group from its centre and offers spring and elastic easings. The
  middle of the hand now goes first and every part overshoots a little and settles.
- Guides to exploded views in Three.js open a model in two stages: assembly groups first,
  then the parts inside each. The hand now does the same.

Anime.js itself is not back in the page. The moves are a few lines of the hand script.

It is in branch `LZ-C5.2`, not in `main`.

Checked in headless Chrome:

- Every step of the story, 2,381 of them: the four rules as before, and the rest of the hand
  never moves back before the shown module is fully out.
- 400 random jumps in the scroll give the same hand as scrolling there.
- At 1440 x 900, 1100 x 1000, 1024 x 768 and 390 x 844, the hand has at least 22 px clear of
  the caption, the nav and the edges of the stage through the first two scenes and the
  return.
- On the rest of the page, no part touches any content at 1440, 1280, 1024, 768 or 390 px
  wide. The least gap is 18 px. 39 of the 40 parts find a place at 1440 px, 36 at 1024 px
  and 14 at 390 px.
- The build passes, the homepage has no script errors, and it does not scroll sideways from
  360 to 1440 px.

Not checked: how it feels under a real wheel, trackpad or finger, and how fast it runs on a
real phone.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The coming apart plays by itself and plays backward if the visitor scrolls back up. | Stay tied to the scroll. |
| The other three modules go home out of sight, during "See what moves.", so the hand comes back with one module out as before. | All four sliding home in view. |
| A littered part with no clear place is left out. | Shrink it, or let the content cover part of it. |
| Parts keep clear by position. Table cells are also white, as a second guard. | White boxes behind every block of text, which would cut parts off in mid-air. |

Sources for the references: [Anime.js stagger from](https://animejs.com/documentation/utilities/stagger/stagger-parameters/stagger-from/),
[Anime.js ScrollObserver synchronisation modes](https://animejs.com/documentation/events/onscroll/scrollobserver-synchronisation-modes/),
[Three.js exploded view, multi-part GLB](https://digitalgarden.si/blog/threejs-exploded-view/),
[Exploded view of a 3D model with React Three Fiber](https://blog.anaili.fr/articles/exploded).

### 2026-11-19: a flat hand the view goes round, a palm that moves back, parts down the page

Three more requests from Lingbo the same day, on top of the entry below:

1. At the start, zoom in and go round the hand, so every side is seen.
2. The hand should end flat and open, facing the visitor, the four fingers pointing at them.
   When the finger comes out, the palm should move back into the distance.
3. At the end, scatter the parts and litter them across the rest of the homepage in light blue.

| | That morning | Now |
|---|---|---|
| HelpingHand | The hand stood upright, seen from the little finger's side, and turned its palm to the visitor as it opened. | The hand lies flat, palm up. The view comes in and goes once round it, then stops in front of the fingertips. The hand opens on the way and ends with its four fingers pointing at the visitor. Near things are drawn larger, so the fingers reach out. |
| Build one finger. | The module slid up out of the upright hand and the rest faded where it stood. | The module slides out toward the visitor. The rest of the hand moves back into the distance, growing smaller, and fades. |
| Try your own design. | The hand came apart and the parts hung there. | The same, then the parts spread over the whole stage and turn pale sky. |
| The rest of the homepage | Plain white behind the sections. | The 40 parts in pale sky behind the sections, drifting and turning a little as the page scrolls. |
| The scroll | 6 screens. | 6.9 screens: the first scene has 800 steps more and the last 700 more. |

It is in branch `LZ-C5.2`, not in `main`. How it is built is under
[The hand on the homepage](#the-hand-on-the-homepage).

Checked in headless Chrome:

- Every step of the story, 2,301 of them: the thumb is never further closed than the index or
  middle finger, no module slides with a bent finger or with the thumb across, the hand only
  comes apart when it is whole and open, and the parts only spread once it is fully apart.
- 400 random jumps in the scroll give the same hand as scrolling there.
- At 1440 x 900, 1280 x 1024, 1100 x 1000, 1024 x 768 and 390 x 844, in 100 frames of the
  first, second and last scenes, the hand always has at least 12 px clear of the caption,
  the nav and the edges of the stage. The spread parts are meant to fill the stage and
  pass behind the caption.
- The build passes, the homepage has no script errors, and it does not scroll sideways at
  390 or 1440 px with the littered parts in place.

Not checked: how any of this feels under a real wheel, trackpad or finger, and how fast it
runs on a real phone. The CAD checks were not run again: the model and the tables did not
change.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The view goes round the hand as the page is scrolled, like every other move. | A turn on a timer when the page arrives. |
| The hand opens during the last part of the turn and is open when the view stops. | Stay closed for the whole turn, then open. |
| Near things are drawn larger in the first scene only. The module's two scenes and the parts stay a flat drawing, as they were framed. | Depth everywhere. |
| After the module's scenes the whole hand comes back upright, the way the coming apart was framed. | Come back flat, as it left. |
| The littered parts are behind the page's content. Panels and tables cover them. | On top of the content, which would put them over the words. |
| On a wide screen two parts in three lie in the margins. On a phone they lie anywhere across. | Margins only, which leaves a phone with none. |
| Beside the caption, a stage squarer than about 3:2 sizes the hand by its width. | Size by height alone, which ran the hand into the caption on a squarer window. |

### 2026-11-19: "Request a kit" goes to all four

Lingbo: for Contact and "Request a kit", everyone's emails, not Lingbo's standing alone.
"Request a kit" now starts one email to all four people, on every page. Under Contact each
address is still its own link to that person. It is in branch `LZ-C5.2`, not in `main`.

One thing to know: a mailto link lists several addresses with commas, as the standard says.
Classic Outlook on Windows may show them as one unknown name until its setting "Commas can
be used to separate multiple message recipients" is switched on. Other mail programs split
them.

### 2026-11-19: the hand opens toward the visitor, and comes apart at the end

Lingbo asked for two new scenes on the homepage. The first caption is about grasp, so the hand
should start closed and open toward the visitor as they scroll, as if offering something. The
last should be "like an explosion", for what a student could go on to build. The two scenes
between them stay as they were. It is in branch `LZ-C5.2`, not in `main`.

| | Before | Now |
|---|---|---|
| On arrival | The hand was open. It closed to the pinch and opened once, on a 5 second timer. | The hand is closed, in the CAD's pinch, and still. Nothing runs on a timer. |
| HelpingHand | The open hand came a little closer. | The hand opens and turns its palm to the visitor. The thumb leaves first, then the fingers, index first. |
| Build one finger. See what moves. | | The same moves. "See what moves." gives up 2% of the scroll. |
| Try your own design. | The module went back in and the hand closed to the pinch. | The module goes back in, the view draws back, and the hand comes apart into its 40 parts. |
| Less motion asked for | The open hand. | The open hand, as before. |

The opening is the CAD's way into the pinch run backward, so the poses are the ones already
checked for collisions. The coming apart is the one move that is not from the CAD. See
[The hand on the homepage](#the-hand-on-the-homepage).

Checked in headless Chrome:

- Every step of the story, 2,001 of them: the thumb is never further closed than the index or
  middle finger, no module slides with a bent finger or with the thumb across, and the hand
  only comes apart when it is whole and open.
- 400 random jumps in the scroll give the same hand as scrolling there.
- At 1440 x 900, 1280 x 640, 1024 x 768, 1100 x 1000, 1280 x 1024 and 390 x 844, no part of
  the hand touches the caption, the nav or the edge of the stage in either new scene. The
  least clear space is 8 px, at 1100 x 1000.
- The build passes, the homepage has no script errors, and it does not scroll sideways from
  360 to 1440 px.

Not checked: how the two new scenes feel under a real wheel, trackpad or finger. The CAD
checks (`--check`, `--check-path`) were not run again: the model and the tables did not
change.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The closed hand is seen from the little finger's side, where the thumb and fingers show as one closed grip. | From the thumb's side, where the electronics box fills the view. |
| "Toward the visitor" is a turn of the palm to face them, a lean of the fingertips toward them and a small step closer. The fingers stay pointing up. | The hand turned over, fingers pointing at the visitor. Without perspective they would shrink to stubs. |
| The timed pinch on arrival is gone. The hand waits, closed, for the scroll. | Keep it. It would open the hand before the visitor did. |
| The parts fly apart and stay apart at the end of the scroll. They turn a little, each the same way every time. | A tidy exploded drawing with nothing turned, or parts that fall. |
| The module goes back in before the hand comes apart. | The hand coming apart with one module already out. |
| On a stage squarer than about 3:2 the parts are drawn smaller. | One size, which put the thumb's parts over the caption on a squarer window. |

### 2026-11-19: everyone's address under "Talk to us"

Lingbo: the place to reach out showed only Lingbo's address, and that read oddly. "Talk to
us", the navy band at the foot of the Team page, had one button with that address on it. It
now lists all four, each a mailto link to that person, above "Request a kit". It is in branch
`LZ-C5.2`, not in `main`.

No page on the site now shows one person's address alone. "Request a kit" still started an
email to the project manager only (changed later that day: see the entry above). Screenshots are in
`screenshots/talk-to-us/`.

| Decision | Option not taken |
|---|---|
| The four addresses go in the band that had the one. | A separate Contact page with its own link in the nav. It was built and taken out again: with a demo role set the nav has no room for one more link. |

### 2026-11-18: everyone's address under Contact

Lingbo asked for all four addresses under Contact. Contact is the last column of the footer,
so it is on every page. It is in branch `LZ-C5.2`, not in `main`.

| | Before | Now |
|---|---|---|
| Contact, in the footer | One address: Lingbo's at NYU. | Four addresses, one per person, in the Team page's order. Each is a mailto link to that person with the subject "HelpingHand question". |
| "Request a kit", everywhere | Lingbo's NYU address. | Lingbo's Gmail address. |
| "Talk to us", on the Team page | A button showing Lingbo's NYU address. | The same button, showing Lingbo's Gmail address. (All four addresses since 2026-11-19: see the entry above.) |
| The NYU address | In the footer and on the Team page. | Nowhere on the site. |

The four people are now listed once, in `src/lib/team.ts`. The Team page and the footer both
read it. The homepage's footer is a hand-built copy in `index.html`: change both together.

The footer's last column is a quarter wider than the middle one. At 768 px the longest
address did not fit the old column and broke in two.

Checked on the built site in headless Chrome: on all 23 pages, at 360, 390, 768, 1024, 1280
and 1440 px wide, nothing scrolls sideways and every address sits on one line.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The NYU address is replaced, not kept as a fifth. The site now shows one address per person. | Keep it above the four. Lingbo would be listed twice. |
| "Request a kit" goes to one person, the project manager. Outlook on a school computer may not split a list of addresses in one mailto link. | One link that writes to all four. |
| The addresses stand alone, with no names beside them. Each one reads as its owner's name. | Name and role on each line. |
| "Talk to us" on the Team page keeps one button. All four addresses are on the cards above it and in the footer below it. (Changed on 2026-11-19: see the entry above.) | The four addresses there a third time. |

### 2026-11-18: the scroll story does what its captions say

Lingbo asked for the animation to match the text beside it: where a caption speaks of one
finger, a finger module should come out of the hand and be shown. And for the thumb and the
fingers to move more smoothly, on the paths the CAD gives them. Only the hand's script on the
homepage changed. No words and no layout changed. It is in branch `LZ-C5.2`, not in `main`.

| | That afternoon | Now |
|---|---|---|
| "Build one finger." | The whole hand closed to the pinch while the view went once round it, close enough that the hand ran off the stage. | The middle finger's module slides 130 mm straight out of its socket and the rest of the hand fades. The module is turned once round, laid across the stage, and curls to its limit and opens. |
| "See what moves." | The hand opened, four finger modules slid 45 mm out and the thumb module rose, while the view went round again. | The same module from its side. Its colours drain to pale grey, then each link turns navy in the order the motion travels: carriage, link, first segment, bar, middle segment, bar, fingertip. The finger curls as they go. |
| "Try your own design." | The modules slid back. | The module slides back into its socket, then the whole hand makes its grip, the CAD's pinch, and holds it. |
| The view | Two full turns round the whole hand, with swings of zoom, tilt and bank on top. | One move to the module and one move back. The whole hand is never turned round. |
| Scrolling | The hand jumped to the scroll position at once, so each click of a mouse wheel showed as a jump. | The story follows the scroll with a soft lag of about half a second. |
| Scrolling back up, or jumping | Parts could stay where a later scene had left them. In a test, 331 of 400 jumps to a random point gave a wrong hand. | A scroll position always gives the same hand: 400 of 400. |
| The first five seconds | Fingers and thumb started and stopped at full speed. Scrolling during them froze the hand part-closed until the grip scene. | They ease in and out, and scrolling away lets go of the pinch over half a second. |
| Weight of the page | `index.html` 1.41 MB, 88 KB of it the Anime.js library. | 1.33 MB. The library is gone. |

Why jumps went wrong: the library only writes the moves that are running at the moment it is
asked, so a dial kept whatever the last scene had left in it. The story is now a list of
moves read by a few lines of the page's own script, which sets every dial every time.

Checked:

- Every part's place as the page works it out, against the export script's own maths, which
  `--check` holds to the CAD: 0.00005 mm apart at most, in eight poses, three of them with
  the module 130 mm out.
- Through the whole scroll, sampled every 5 steps of 10,000: the index and middle fingers
  are never behind the thumb on the way into the pinch, and a module only slides while its
  finger is straight and the thumb is at rest. Those are the conditions the CAD checked.
- A module pulled out alone passes its neighbours: it is 30.2 mm wide at its widest and the
  sockets are 36.6 mm apart.
- `scripts/hand_motion.py --check --check-path`, run again that evening, passed, and the
  data it rebuilt from the CAD is the block already in the page: see
  [The hand on the homepage](#the-hand-on-the-homepage).
- On the built site in headless Chrome: no script errors, the homepage does not scroll
  sideways at 360, 390, 768, 1024, 1280 or 1440 px wide, and with reduced motion the hand
  stands still at rest beside the four captions.

Decided during that work:

| Decision | Option not taken |
|---|---|
| The module taken out is the middle finger's, the one already shown beside "The kit". | The index finger, the one the thumb pinches. |
| It comes out 130 mm: the furthest the CAD checks, and 6.4 mm clear of its 123.6 mm socket. It is not moved again; the view goes to it. | 45 mm, as before, which leaves most of the housing in the socket. Or carrying the module across the stage. |
| The rest of the hand fades out while the module is shown. | The hand left in view behind it. |
| The module is turned once round its own length before it curls. | Straight to the three-quarter view. |
| In "See what moves" the links turn navy on a pale grey module. | Each link in its own CAD colour. The carriage and the bars are grey and pale blue and did not stand out. |
| No names on the links. | A label naming each link as it turns navy. |
| The taken-apart view, with all four modules out and the thumb module off its rails, is no longer played: no caption speaks of it. `--check` still builds it. | Keeping it under "See what moves". |
| The grip comes last, under "Try your own design", for "predict how the grip will move, then test it". | Under "Build one finger", as before. |
| The captions start at 0, 15, 50 and 80% of the scroll. | Golam's 0, 21, 49 and 86%. |
| The Anime.js library is taken out. | Keeping it and resetting every dial before each seek. |
| The scroll is followed with a lag. | The exact scroll position, as before. |
| The opening leans in less (zoom up by 0.2, was 0.33), so the hand stays on the stage. | As before. |
| The scroll is as long as it was: six screens. | A longer scroll, to give each move more room. |

### 2026-11-18: emails on the Team page

Lingbo gave the four addresses. Each person's card on the Team page now shows theirs under
the role, as a mailto link. It is in branch `LZ-C5.2`, not in `main`.

Decided during that work:

| Decision | Option not taken |
|---|---|
| On the Team page only. The team teaser on the homepage stays names and roles. | The addresses on the homepage too. |
| Contact and "Request a kit" still go to Lingbo's NYU address, so the site shows two addresses for Lingbo. (Changed later that day: see "everyone's address under Contact" above.) | Lingbo's Gmail address there too. |
| In a narrow column an address breaks at the @. | Smaller type, or a break wherever the line ends. |

### 2026-11-18: the hand moves the way the CAD does

Lingbo asked for the animations to be brought up to the latest CAD, and said some of the
movements were wrong. They were: the page bent the hand by itself, at joints placed by eye.
Now the page holds no joint of its own. The shape and every movement are exported from the
CAD by `scripts/hand_motion.py`. It is in branch `LZ-C5.2`, not in `main`.

| | Before | Now |
|---|---|---|
| The model | An older hand, 32 mm between the fingers, put in on 2026-11-15. | Hand v11, the CAD of 2026-11-17: 36.6 mm between the fingers, the thumb and its motor as a module on the palm's side. |
| A finger | Three hinges set in the page, turning 49°, 70° and 66°: a fist of 185°. Links and coupler bars turned with whichever segment they were tied to, so they left their pins. | One number, how far the motor's carriage has run along its screw (18 mm). The CAD's linkage table places the carriage, the link, three segments and two coupler bars for it. At the end of the travel the knuckle is at 53.5°, the middle joint 26.8° further and the tip 36.1° further. That is all this hand can curl. |
| The thumb | Turned flat in the plane of the palm, about three pivots set in the page, by the average of the four fingers. As the fingers closed it swung outward, away from them. | Swings across the palm on the VEX 393's shaft and curls by its own carriage, as built. |
| The grip | A fist, with parts passing through each other. | The CAD's pinch pose: fingers at 40°, thumb swung 70° and curled 36°, the thumb tip on the index fingertip and nothing else touching. |
| The taken-apart view | The finger linkages slid 25 mm forward and fanned out sideways, leaving their motor housings in the palm. | Each finger module slides 45 mm straight out of its socket, housing and all, and the thumb module rises 45 mm off its two rails. Both are how the CAD takes the hand apart. |
| Beside "The kit" | Billy's video of the older upright finger coming apart. | The middle finger's module from the same data, curling to its limit and opening, every 7 seconds. Housing in sky, carriage in lime, links in white. |
| Weight of the page | `index.html` 1.97 MB, and a 2.6 MB video. | `index.html` 1.41 MB. No video is asked for. |

Golam's four scroll scenes, their timing, the camera moves and the five colours are kept.

Checked against the CAD: the exported parts, moved by the tables, sit within 0.04 mm of the
CAD built at the same pose, in five poses. The way into the pinch was built in the CAD at 35
poses and nothing touches before the two tips do.

Decided during that work:

| Decision | Option not taken |
|---|---|
| "The latest CAD" is hand v11: the last one built, marked current in the CAD notes, and made for Lingbo's own housing. | "Hand v10 full curl", built the same evening, whose fingers reach 90°. The CAD notes leave the choice between the two open. It is in [To do](#for-the-team-to-decide). |
| The grip scene and the opening close to the pinch, with the fingers at 40°. | The fingers at their 53.5° limit with the thumb at rest. |
| The fingers come down first and the thumb arrives last, then leaves first. | The thumb in place first. The CAD shows the index fingertip grazing it on the way down (3.4 mm³ at 36°). |
| The Kit page is left as it is, on hand v10 with v10's numbers. | Re-exporting its two models and changing five rows of its spec table to v11's. That changes what the site says the product is, so it waits for the choice above. |
| A live finger replaces Billy's video. The video file stays in `public/videos/`. | Keeping the video of the older finger, or leaving the stage empty until a new one is rendered. |
| Parts that cannot be seen are left out: the motors in their pockets, the boards in the closed box, the eight screws inside the palm. | Exporting every part. The data would be heavier for nothing visible. |
| The hand is drawn 7% smaller, because hand v11 is 20 mm wider and 9 mm longer and would otherwise run off the stage. | The same scale, cropped. |
| The model stays inside `index.html`, as Golam set it up on 2026-11-15. | A separate file fetched by the page. |

### 2026-11-18: closer to the poster

Lingbo asked for the site to match the poster more. The build of the day before used the
poster's colours and blocks but read heavier than the poster does: extra-bold headlines,
large navy statements, thick labels. This pass takes the type and the blocks back to what
the poster shows. It is on the build machine only.

| | Build of 2026-11-17 | Now |
|---|---|---|
| Logo | The names in text. | The HandiWorks mark, traced from the poster, in the nav, the footer and the browser tab. The footer carries the poster's lockup: the mark, "HandiWorks", and "Co." under its end. |
| Weights | Up to 800, with the letters pulled tight. | Three, as on the poster: 400 for text, 600 for labels and small headings, 700 for titles. |
| Section label | Heavy capitals in a tall box, with a hairline rule. | The poster's: lighter capitals, a closer box, a 2px rule after a gap. |
| The sentence under a label | A navy headline, 26 to 36px. | Black and bold, 20 to 26px. Where the words are the poster's, regular with the poster's bold words: "To **transform** how robotics is taught". |
| Text on white | Ledes in grey. | Black, as on the poster. Grey is kept for captions and sources. |
| Stat panel | Number, a square bar on a track, then a sentence. | The poster's order: caption, number, label, bar. The bar has round ends and no track. Sky numbers are lighter, white ones bold. |
| The 18% / 42% pair | Sentence labels. Each bar was a share of its own track. | Labels in capitals in the colour of their number. The 42% bar is full width and the 18% bar is in proportion to it, as drawn on the poster. |
| Figures in a row | Three separate navy panels. | One navy block split by hairlines, like the two figures on the poster. On The Problem and on the homepage. |
| Bars | Under every big number. | Only under a percentage. The homepage's 3, 6 and 11+ have none. |
| Result table | Pale cell lines, bold header and row labels. | The poster's thin grey grid, with lighter header and row labels. |
| Objectives | Plain text. | Bold on the poster's words: scalable, affordable, accessible. |
| Roadmap timeline | Phase above the line, text below, left-aligned. | The poster's "Next steps": centred on open circles, with the phase and its text swapping sides from one step to the next. Stacked on a phone. |
| Homepage, the three subjects | Three grey cards. | Three columns split by hairlines, like the poster's columns. |
| Nav | Menu button below 960 px. | Below 1024 px: the mark needs the room once a role is set. |

Decided during that work:

| Decision | Option not taken |
|---|---|
| Trace the logo from the poster and use it now, as a stand-in. | Text only until Golam's file arrives. |
| In the nav the mark sits beside "HelpingHand", with "HandiWorks Co." after it. The poster's own lockup is in the footer. | The poster's lockup in the nav, with the product name only on the homepage. |
| Inner page headers stay left-aligned. | A centred title and tagline on every page, as in the poster's header. |
| The homepage's first screen keeps Golam's layout: name, tagline and paragraph beside the hand. | A navy title band above the hand, as on the poster. It would push the hand below the first screen. |
| Short labels for the 18% / 42% pair: "No computer science classes at school" and "Computer science classes at school". The report's full wording stays in the note under the pair. | The poster's "tech opportunities" wording, which the report does not support. |
| One navy for every block. | A second, lighter navy for the stat panel, which is how it looks in the poster image. |
| A stat bar has round ends: the one place a corner is not square. | Square bars, to keep one rule. |
| The poster's red "$500" is not used. | A red accent colour. The figure is not on the site. |

### 2026-11-17: the site built to the poster theme

Prompts 1 to 7 were run in one evening by two Claude sessions working in the same checkout,
then prompts 8 and 9. This is on the build machine only.

What a visitor would see change, from the site on GitHub to the build:

| | On GitHub (`main`, 2026-11-15) | On this branch |
|---|---|---|
| Pages | One homepage. | The homepage, 22 inner pages and a 404 page: The Problem, The Kit, Lessons, Lesson 1 in four pages, Sign in, two dashboards, Roadmap, Team, a style guide, and coming-soon pages for the lessons not written yet. |
| Look | Dark stage with a grid behind the hand. Rounded pill buttons. | White page with navy bands. Square corners. A boxed label heads every section. |
| Colours | Four colour sets stacked in the one file. | One set of eight from the poster: navy, white, panel grey, edge, lime, sky, ink, rule. |
| Type | Orbitron, Share Tech Mono, Barlow Condensed and DM Sans, loaded from Google Fonts. | Inter only, from one font file in the repo. |
| Navigation | Home, The product, Lessons, Our team, "Enter learning lab". All of them jump within the one page. | The Problem, The Kit, Lessons, Roadmap, Team, Sign in. Each opens a page. The same nav is on every page. |
| Lessons and sign-in buttons | Jump to the note "Login and lessons require server hosting." | Open the lessons and the sign-in page. The note is gone. |
| First screen | "Our mission" above the name. | The name, then the poster's tagline "Putting Robotics Within Every Student's Grasp", then the same paragraph. |
| The hand | Golam's model and four-step scroll story. | The same model data, byte for byte, and the same four steps, on a light stage. |
| The electronics, in words | "six positional servos" and "a three-axis gyroscope and accelerometer". | "An Arduino Mega runs six DC motors, with two push buttons to drive them", as the circuit is built. |
| The class | Named twice on the homepage ("EG-UY 1004"). | Named once on the whole site, on the Team page. |
| Motion | Sections fade up as they are scrolled to. | One idea, "lines draw": a section label's box and rule, and a stat bar, extend from the left. Pages cross-fade into each other with the nav held still. |
| Loaded from other sites | Google Fonts, and the finger video by its full `github.io` address. | Nothing. The site runs with no network. |

Why: the site has to read as one company with one look, the poster is that look, and a judge
has to be able to click from the homepage into real pages.

The inner pages arrived in an earlier design, the Workbench look, which was never published.
These parts of it went:

- warm paper background `#F5F3EC` became white
- safety orange `#FF5A1F` became navy
- Space Grotesk and JetBrains Mono became Inter
- the graph-paper grid and the mono callouts on models were removed
- teal and amber status colours became lime, panel grey and navy

The homepage carried four stacked colour sets and four web fonts. They collapsed into the
theme's colours and its one font. The hand keeps its own material colours: those are baked
into the model, not the page.

Decided during that work:

| Decision | Option not taken |
|---|---|
| Square corners everywhere, as on the poster. Circles only for numbered points, timeline nodes and status dots. | Rounded cards and pill buttons. |
| The boxed section label is the heading of a section. No small line above a heading anywhere. | A label above a larger heading. |
| One motion idea, "lines draw": a section label's box and rule, and a stat bar, extend from the left as they come on screen. Pages cross-fade into each other with the nav held still. Both switch off when the reader asks for reduced motion. | Fade-ins on every block; count-up numbers. |
| The Problem leads with the poster's 18% / 42% figure in the page header, worded as the report words it. (Until 2026-11-24: it is now a row under "Evidence", and the header shows robotics teams by school poverty.) | The poster's "tech" wording. |
| Lessons are listed as numbered rows, one per line, not a grid of cards. | Cards. |
| The roster on the teacher dashboard is a result table: lime cells for Done, as on the poster's testing table. | Three percentage tiles. |
| "Part" is the word on the page for CAD, Hardware and Software. The code still says `portion`. | "Portion" on the page. |
| Lesson 1's title is Billy's, "Build a Finger". His quiz and "Go further" sit at the end of the Software part; his teacher notes are split across the four pages where each applies. | Everything on the overview page. |
| Billy's five step models are trimmed at their cut when converted (`scripts/stl_to_glb.py`): his files keep whole triangles that cross the cut, which show as shards. | Showing the files as they are. |
| Two sentences of Billy's CAD text that tell the student to import the example STL in inches are left out, because the files are not offered. One sentence says why. They return with the downloads. | Offering the STL files now. |
| The navigation folds into a Menu button below 960 px and drops "HandiWorks Co." below 1100 px, so it still fits once "Switch role" and "Teacher dashboard" are showing. | One breakpoint at 900 px. |
| Homepage wording: "Four engineers. One shared curiosity." (was "Four students"), to match the Team page; the three stat panels are labelled "The kit in numbers" (was "How the hand works"). | Leaving both. |
| With reduced motion on a laptop, the homepage puts the captions beside the hand. | The hand stacked under the captions, as on a phone. |

### 2026-11-17: the repo reorganised

Earlier the same day, before any prompt ran. What it did, on the branch then called
`site-buildout`:

- Removed from the working tree: `app/`, `version-1/`, `assets/hand-colored.mesh.gz`. All
  three remain in the git history.
- Moved the inner pages in from Lingbo's earlier Workbench demo site (`src/`, `public/`,
  `scripts/`, the Astro and npm config). That site was never published. A copy of it as it
  stood is archived in Lingbo's private repo `lingbo-z/Website-V1`.
- Copied the hero video into `public/videos/` and pointed the homepage at it with a
  relative path.
- Replaced the deploy workflow: it now builds the Astro pages, adds the homepage, and
  publishes the result.
- Added `npm run shots` and the homepage script check.

Decided during that work:

| Decision | Option not taken |
|---|---|
| Branch name `site-buildout`. Lingbo renamed it `LZ-C5.2` on 2026-11-18, when it was first pushed. | Any other name. |
| `index.html` stays at the repo root and a few lines in `astro.config.mjs` copy it into the build and serve it in `npm run dev`. | Moving it to `public/index.html`, which needs no code but changes where Golam edits. |
| The Workbench site's own home page was dropped, since Golam's is the homepage. It is in the archive. | Keeping it as a second landing page. |
| Workflow renamed from `preview.yml` ("Website preview") to `deploy.yml` ("Deploy site"), Node 24, built site kept as the `helpinghand-site` download. | Editing `preview.yml` in place. |
| The inner pages kept the Workbench look and placeholder models through the reorganisation. Prompts 1, 4 and 5 replaced both later that day. | Restyling during the reorganisation. |
| Rule 5 applied to the homepage: prompt 2 took out its two mentions of the class. | Leaving the class named on the homepage. |
| Prompt 2 turned the homepage's dark stage light, so that it matches the poster and the hand's navy parts stay readable. | A navy stage with white captions. It is in [To do](#to-do). |

## The hand on the homepage

Since 2026-11-18. The homepage draws two things from one block of data inside `index.html`:
the whole hand in the scroll story at the top, and one finger module beside "The kit". The
block sits between two `HAND-DATA` comments and is written by `scripts/hand_motion.py`. Never
edit it by hand.

**Where it comes from.** The CAD is not in this repo. It is in `~/workspace/SLDP CAD` on the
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

Neither check reads the page's script. What ties the page to them is in
[Design changes](#design-changes), under "the scroll story does what its captions say": the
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
four subsections of this section record the first three; the wording is in
[Design changes](#design-changes), the entry of 2026-11-24 about the poster.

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
2026-11-24 as "Current Final Prototype Cost Table.png". The Kit shows it under "What it costs"
(built by the session that rebuilt The Problem that day: see its entry under
[Design changes](#design-changes)).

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

## The plan

### What the site has to do

On Dec 1 a judge scrolls it on a laptop. It has to read as a real company selling a modular
robotic-hand kit with a CAD, hardware and software curriculum for ages 11 and up, and it has
to show how a teacher and a student would use it. Real teachers and learners are the second
reader.

The plan covers the demo path and nothing else:

1. Home
2. The Problem
3. The Kit
4. Lessons
5. Lesson 1: overview, then CAD, Hardware, Software
6. Sign in as a teacher, teacher dashboard
7. Sign in as a student, student dashboard, then the Simulator from it
8. Team, with the roadmap as its second section

### Decisions

- **One site, in this repo.** The homepage stays Golam's hand-edited `index.html`. Every other
  page is a static Astro page under `src/`, built and published together with it.
- **Static mock through Dec 1.** No accounts, no database, no server. Real login is a
  Roadmap item.
- **One nav on every page:** The Problem · The Kit · Lessons · Team, plus a
  "Classroom demo" button. Four links since 2026-11-29, when Lingbo moved the Simulator and
  For teachers into Lessons (`/lessons/simulator/`, `/lessons/teachers/`): the Lessons page
  lists both and the footer links to them. From 2026-11-25 until then the Simulator was a
  nav link that went in as a student, and For teachers was one from 2026-11-24. Roadmap left the nav on 2026-11-25: it is a section of Team
  (`/team/#next`), and `/roadmap/` sends the reader there. On the homepage the product and team sections stay as
  teasers that link to the full pages. Until 2026-11-24 there was no For teachers page and
  the button said "Sign in"; a first-time visitor read that as needing an account. The page
  it opens is still `/signin/`.
- **One look, from the team poster.** It is written down under
  [Theme](#theme). Light only.
- **Lesson 1 is Billy's**, from the `version-1` branch, ported to static pages and labelled
  as a draft until the team has reviewed it.
- **Real 3D models only.** The Kit shows the current hand from Lingbo's CAD with a version
  caption. Lesson 1 shows Billy's five step models. The homepage keeps Golam's hand.
- **Downloads:** the Arduino sketch only. CAD files are held until a licence is chosen.
- **Missing content ships as a labelled placeholder.** No prompt waits on a teammate.
  [Who owes what](#who-owes-what) lists it.
- **Contact** is four mailto links, one per person. "Request a kit" is one mailto link to all
  four, and since 2026-11-24 it opens with three questions already in the message (school,
  grade, class size). The addresses are in `src/lib/team.ts`; the link is `KIT_REQUEST` in
  `src/lib/url.ts`, with a copy written out by hand in `index.html`.
- **It must run with no network.** Fonts, scripts, models and video are all in the repo.

### Rules for every prompt

1. **Static only.** No accounts, database, server or API calls. Sign in sets a role in the
   browser (`localStorage` key `hh-role`) and nothing more.
2. **Say what is unfinished, once.** Anything that is a draft, demo data or coming soon
   carries that label on the page. Never make a mock look like a working feature. Since
   2026-11-24 a page says it in one place, the line under its title, and not on every
   caption and row: a first-time visitor counted about two dozen such labels and stopped
   trusting the page.
3. **Invent nothing.** Specs, quantities and prices come from the CAD READMEs or from the
   team. Every figure has a source a reader can open, with its year, recorded in
   `src/data/evidence.ts`. If a fact is missing, leave it out and add it to
   [Who owes what](#who-owes-what).
4. **Fictional people only** in the dashboards. Never a real student.
5. **It reads as a company.** The class is mentioned once on the whole site: the line
   "Founded at NYU Tandon, 2026, as a Semester-Long Design Project." on the Team page.
6. **Laptop first**, 13 to 15 inch. At 390 px wide nothing may overlap or scroll sideways.
   Phone layout is not tuned beyond that.
7. **The theme is the [Theme](#theme) section of this file.** Use its colours, its one
   typeface and its building blocks. Do not add others.
8. **Nothing loads from another site.** Outbound links to sources and mailto links are fine.
   `npm run shots` prints a warning for every page that breaks this.
9. **Short words on screen.** Labels and results, not explanations.
10. **The homepage is one hand-edited 1.4 MB file that Golam also edits.** Before touching
    `index.html`, run `git fetch` and merge `origin/main` into the branch. Never read the
    whole file: the animation library and the hand's data sit on three very long lines (552,
    557 and 558 on 2026-11-18, and they move). Work by `grep` and line ranges, and change
    only what the task needs. The two data lines, between the `HAND-DATA` comments, are
    written by `scripts/hand_motion.py` and never by hand: see
    [The hand on the homepage](#the-hand-on-the-homepage).
11. **Links.** Inner pages link with `p()` and `asset()` from `src/lib/url.ts`. The homepage
    links with relative paths (`lessons/`, `team/`).
12. **Branch `LZ-C5.2`. Never commit, never push, unless Lingbo asks.** Lingbo names each
    commit.
13. **Finish the same way every time:**
    - `npm run build`
    - `npm run shots -- <label> <routes>`, then open the screenshots yourself and fix what
      is visibly wrong at either width
    - report: what changed, what you decided without asking and the options you did not
      take, what is still a placeholder, and the screenshot folder to download

### Prompts in use

Prompts 1 to 7 built the site and are finished. They are kept under
[Prompts already run](#prompts-already-run). These four are still in use:

| Prompt | When to run it |
|---|---|
| 8: Offline check and the laptop copy | After any change, and once more before the presentation. |
| 9: Rehearsal | After any change. |
| 10: Content drop-in | Each time a teammate sends something. |
| 11: Lesson 1 after the team review | Once, when the team has reviewed Lesson 1. |

Open Claude Code in the repo folder (`~/workspace/SLDP Website` on Lingbo's build machine),
paste one prompt, review the screenshots it names, then commit under your own name for it.

Each prompt is complete on its own. Paths that start with `~/workspace` are on the build
machine.

#### Prompt 8: Offline check and the laptop copy

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md (Decisions and
Rules) first, and follow the Rules. Do not commit or push. Run this after prompts 1 to 7.

Goal: the site works in a room with no network, and Lingbo has a copy to carry.

Do:
1. npm run build, then npm run shots -- p8-offline. Fix every "loads from another site"
   warning and every script error it prints.
2. Search dist/ for anything else fetched at runtime from another host: scripts, styles,
   fonts, images, video, models. Outbound links and mailto links are fine.
3. Make a zip that holds the built site inside a folder named HandiWorks-Co.-Website, plus
   a short text file saying how to open it on a laptop with no network: start a local file
   server one level above that folder, then open
   http://localhost:8000/HandiWorks-Co.-Website/ . Give the command for macOS and for
   Windows. Write the zip outside the repo, in ~/workspace/.
4. Unzip it somewhere temporary, serve it that way, and take screenshots of the demo path
   from that copy to prove it works.

Done when:
- npm run shots prints no warning and no error for any demo-path page
- the zip exists, and the screenshots taken from the unzipped copy show fonts, models and
  the homepage hand
```

#### Prompt 9: Rehearsal

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md (the demo path,
Decisions and Rules) first, and follow the Rules. Do not commit or push.

Goal: walk the demo path the way a judge will and leave a short list of what is still
wrong.

Do:
1. npm run build, then npm run shots -- rehearsal.
2. Check every link in the nav, the footer and every button on the nine demo-path steps:
   each one opens a page that exists in dist/.
3. Look at every screenshot at both widths. Note anything that overlaps, runs off the side
   at 390 px, is unreadable, shows a placeholder high on the page, or does not match the
   Theme section of docs/README.md.
4. Read every page once for wording: one name per thing across the whole site, no
   leftover draft text that is not labelled as a draft, no claim that breaks rule 3.
5. Fix what takes minutes. List the rest, most damaging first, with the page and what to do.
6. Bring "Who owes what" in docs/README.md up to date: tick what has arrived,
   add what you found missing.

Done when: the report gives the fix list, the updated who-owes-what list, and the
screenshot folder.
```

#### Prompt 10: Content drop-in

Use this each time a teammate sends something. Fill in the three blanks.

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Rules and Theme),
and follow the Rules. Do not commit or push.

New content from ______ for the ______ page:
______ (paste the text, or give the path to the file or image)

Put it on the page in place of the placeholder that is there, and remove that
placeholder's label. Keep the sender's wording, trimmed to fit: short labels, no filler.
Do not fill gaps yourself. If something needed is missing, or a figure has no source, leave
that part as a labelled placeholder and list it in the report. Images go in public/images/
at a sensible size. Tick the item in "Who owes what" in docs/README.md.

Done when: npm run build passes, npm run shots -- content <the page> shows the new content
at both widths, and the report lists anything still missing.
```

#### Prompt 11: Lesson 1 after the team review

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Rules and Theme),
and follow the Rules. Do not commit or push.

The team has reviewed Lesson 1. Their changes:
______ (paste the notes, or give the path to the reviewed text)

Apply them to the four files under src/content/lessons/beginner/01-finger-module/. Remove
"Draft · under team review" from each part the team approved and leave it on the rest. If
the CAD steps changed, rebuild the step models the way prompt 5 did. Update the dashboards'
mock data if lesson or part names changed.

Done when: npm run build passes, npm run shots -- lesson1-final with the five Lesson 1
routes shows the reviewed lesson, and the report lists every part that is still a draft.
```

### Not in this plan

Real accounts and classrooms, the forum and showcase, a custom domain, CAD downloads, a
native slide deck, the Intermediate track, and tuning for phones. They are Roadmap items for
after Dec 1.

## Prompts already run

Prompts 1 to 7 were run on 2026-11-17 and are finished. They are kept as the record of what
each page was built to do. Do not run them again: file names and line numbers in them
describe the repo as it was before they ran.

### Prompt 1: Theme

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme), and follow the Rules. Do not commit or push.

Goal: every inner page wears the poster theme, and the shared nav and footer are final.
The homepage (index.html) is not part of this prompt.

Read: src/styles/global.css, src/layouts/BaseLayout.astro, src/components/ (Nav, Footer,
StatusLine, PageHeader, Stat, ModelViewer, Callout, DemoBanner, LessonCard),
src/pages/styleguide.astro.

Do:
1. Replace the Workbench tokens in global.css with the theme's colours. Rename a token when
   its old name no longer describes it. Remove the graph-paper grid, the mono label styles
   and the model callouts.
2. Inter, self-hosted. Put one copy of the font files and its licence in public/fonts/ so
   the homepage can load the same files later. Remove the Google Fonts links from
   BaseLayout. Check in dist/ that the font URL includes the base path and that the file
   is served.
3. Build the theme's building blocks as shared classes or components: band, section label
   with its rule, panel, stat panel, result table, numbered point, timeline, the three
   button styles, the four status labels.
4. Nav on every inner page: wordmark linking to the homepage, then The Problem, The Kit,
   Lessons, Roadmap, Team, then a Sign in button. Keep the existing behaviour that turns
   Sign in into the dashboard link once a role is set. Navy band, white text.
5. Footer: navy band. "© 2026 HandiWorks Co.", Contact and Request a kit as mailto links
   (the helper in src/lib/url.ts), the page links, one status line saying the site is a
   demo.
6. Rebuild /styleguide/ so it shows every colour, the type scale and every building block.
7. Go through every page and remove leftovers of the old look. Do not rewrite page content:
   prompts 3 to 7 do that.

Done when:
- grep finds no fonts.googleapis, no "Space Grotesk", no "JetBrains", and none of the old
  hex values (#FF5A1F, #F5F3EC, #0F6E8C, #FFC53D) under src/
- npm run shots reports no page loading from another site, apart from the homepage
- body text and labels meet 4.5:1 contrast; the sky colour is never text on white
- npm run build passes
- npm run shots -- p1-theme /styleguide/ /problem/ /kit/ /lessons/beginner/ /signin/ /team/
  and you have looked at each image at both widths
```

### Prompt 2: Homepage

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme; rule 10 above all), and follow the Rules. Do not
commit or push. Prompt 1 must already be done.

Goal: the homepage leads into the real pages and wears the same theme as they do. It stays
Golam's single hand-edited index.html. The hand, its model and its scroll animation are not
redesigned.

First: git fetch, and merge origin/main into the branch if index.html changed there.
Then look at screenshots/baseline/home-1440-*.png (run `npm run shots -- baseline /` if the
folder is missing) so you know what the page looks like before you change it.

Map of index.html: lines 1 to about 60 hold the styles, including four stacked colour sets
(the last unscoped one wins) and the font links. About 1815 to 1930 is the page markup.
About 1932 to 1977 are small scripts. About 1978 to 1984 is the Anime.js library. About
1986 to 2166 is the hand code, with the model as one very long line near 2014. The footer
note is near 2169. Confirm with grep before editing: line numbers move.

Do:
1. Nav: the same items as the inner pages, linking with relative paths: problem/, kit/,
   lessons/beginner/, roadmap/, team/, signin/. The wordmark goes to the top of the page.
2. Every button that now jumps to #runtime-required ("Enter learning lab", "Start
   learning", the Lessons link) goes to lessons/beginner/ or signin/. Delete the
   #runtime-required note and its "Login and lessons require server hosting" text.
3. The product section and the team section stay as teasers. Give each one link to its full
   page: kit/ and team/.
4. Colours: collapse the four colour sets into one :root block that uses the theme. Header
   and footer are navy bands. The sections below the hand are white with section labels.
   The hand's stage becomes light, white into panel grey, as the middle of the scroll story
   already is, with navy and black captions: the hand has dark navy parts and has to stay
   readable in every frame. Update the colours the hand script sets from JavaScript
   (--bg, --fg, --story-accent, the background hue, the backdrop grid). Leave the hand's own
   material colours alone.
5. Type: Inter from public/fonts/ (path fonts/...). Remove the Orbitron, Share Tech Mono,
   Barlow Condensed and DM Sans links and imports.
6. Words: tagline and product paragraph from docs/README.md (Theme). The class is not
   mentioned on the homepage (rule 5): remove "Created for EG-UY 1004..." and the
   "EG-UY 1004 Section B2" footer line. Check every factual claim on the page against
   docs/README.md (Theme) and the CAD READMEs in ~/workspace/SLDP CAD/ (for example the page
   says "six positional servos" and "gyroscope", the circuit is six DC motors on two motor
   shields). Correct what is plainly wrong and list every such change in your report.

Options, for the report: if Lingbo would rather keep Golam's dark stage for the hand, the
alternative is a navy stage with white captions. Say how the hand's navy parts read on it.

Done when:
- index.html contains no fonts.googleapis, no khan-builds.github.io, no #runtime-required,
  no EG-UY
- npm run build passes (it checks that the homepage scripts still parse)
- npm run shots -- p2-home / prints no script error and no load from another site
- you have looked at every home-1440 and home-390 frame: the hand renders and moves between
  frames as it does in screenshots/baseline/, and every caption is readable
- every nav and button link on the homepage opens a page that exists in dist/

Tell Lingbo in the report that this prompt changed Golam's file, and how much.
```

### Prompt 3: The Problem

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme), and follow the Rules. Do not commit or push.
Prompt 1 must already be done.

Goal: The Problem page makes the case in the poster's words and backs every number.

Read: src/pages/problem.astro, src/data/evidence.ts, the sections "Words from the poster"
and "Figures from the poster" in docs/README.md (Theme).

Do:
1. Open with the poster's Goal and Background text and the two objectives as numbered
   points.
2. Lay the page out with section labels and stat panels. Keep the 15 sourced figures that
   are already there. Lead with the three strongest and group the rest.
3. The 18% / 42% figure: find the Gallup and Amazon Future Engineer report (2021) online,
   check both numbers and what they measure against it, then add it to evidence.ts with the
   URL and year and show it as a stat panel. If you cannot confirm it, leave it off the
   page and say so in the report.
4. "Over 250,000 high school students" and the "$500" kit: look for a source for each.
   Add one only with a source you have opened and read. Otherwise leave it off.
5. Every number on the page links to its source and shows its year.

Done when:
- every figure on the page has an entry in evidence.ts with a URL and a year
- no figure appears that the report lists as unconfirmed
- npm run build passes
- npm run shots -- p3-problem /problem/ and you have looked at both images
```

### Prompt 4: The Kit

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme), and follow the Rules. Do not commit or push.
Prompt 1 must already be done.

Goal: The Kit page shows the real hand and says only true things about it.

Read: src/pages/kit.astro, src/components/ModelViewer.astro, and the CAD notes on the build
machine: ~/workspace/SLDP CAD/README.md, then the README of the newest dated folder it names as
current (on 2026-11-17 that was "11.17 Thumb Updates/", hand v10). Read which hand variant
is current there. Do not guess.

Do:
1. Write scripts/step_to_glb.py. It runs with ~/.venvs/sldp-cad/bin/python (build123d is
   installed there), reads a short manifest in the script (source STEP, output name, parts
   to drop) and writes GLB files to public/models/. Keep the part names from the STEP as
   node names.
2. Export the current hand assembly and one finger. Keep each file under 3 MB: coarsen the
   tessellation or drop internal parts before giving up detail on the outside.
3. Show them on the page with model-viewer. Caption each with its CAD version and date.
4. Delete the placeholder models (public/models/finger.glb, hand.glb),
   scripts/make_placeholder_models.py and the "models" script in package.json. Other pages
   that pointed at them now point at the real ones.
5. Rewrite the spec rows from the CAD READMEs only. Drop any row you cannot back.
6. Add "Testing so far" with the result table from docs/README.md (Theme), and a "Circuit"
   section with the description from the same file. The circuit diagram is a labelled
   placeholder until the image file arrives.
7. Keep what is in the box, how a lesson works, and the design, build, code loop, in the
   poster's product paragraph and short labels.
8. No CAD downloads.

Done when:
- no page shows a generated placeholder shape, and grep finds no "placeholder" next to a
  model under src/
- each GLB is under 3 MB and its caption names the version
- every spec on the page can be found in a CAD README (list file and line in the report)
- npm run build passes
- npm run shots -- p4-kit /kit/ and the models are visible in the images
```

### Prompt 5: Lessons and Lesson 1

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme), and follow the Rules. Do not commit or push.
Prompt 1 must already be done.

Goal: Lesson 1 is Billy's real lesson, as static pages, marked as a draft under review.

Read: src/content.config.ts, src/content/lessons/beginner/01-finger-module/ (index, cad,
hardware, software), src/pages/lessons/. Billy's lesson is on another branch. Read it
without switching branches:
  git show origin/version-1:src/content/lessons/01-finger-module.mdx
  git ls-tree -r -l origin/version-1 -- public

Do:
1. Split Billy's lesson across the four existing files: overview, CAD (his five build
   steps), Hardware (wiring the servo and button to the Mega, with his safety note),
   Software (his Arduino sketch and upload steps). Keep his wording. Replace the early
   draft text that is there now.
2. Mark the overview and each part "Draft · under team review".
3. His five step models are STL files in origin/version-1 under public/models/lesson-1/.
   Convert them to GLB with ~/.venvs/sldp-cad/bin/python, under 2 MB each, into
   public/models/lesson-1/, and show one per CAD step.
4. Put lesson-1-finger.ino in public/downloads/ with a download button on the Software
   page, and show the code on the page. No CAD zip, no STL links.
5. His quiz becomes a plain list of questions. Teacher notes and the answer key show only
   when the browser role is teacher. That is a display switch, not security: say so in a
   one-line label.
6. Where his branch has only stand-in images, use a labelled image placeholder.
7. Lessons index: Lesson 1 is live. Lessons 2 to 4 and the Intermediate track stay as
   coming-soon cards with the titles they have now.
8. Hide "Open slides" until a slides link exists.

Done when:
- the four Lesson 1 pages show Billy's steps, wiring and code, each with the draft label
- the sketch downloads from the built site
- nothing under dist/ is a .stl or a CAD .zip
- npm run build passes
- npm run shots -- p5-lessons /lessons/beginner/ /lessons/beginner/01-finger-module/
  /lessons/beginner/01-finger-module/cad/ /lessons/beginner/01-finger-module/hardware/
  /lessons/beginner/01-finger-module/software/ and the step models are visible
```

### Prompt 6: Sign in and dashboards

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme), and follow the Rules. Do not commit or push.
Prompts 1 and 5 must already be done.

Goal: a judge can sign in as a teacher, then as a student, and see how each would use the
lessons.

Read: src/pages/signin.astro, src/pages/dashboard/teacher.astro, student.astro,
src/data/mock.ts, src/components/RoleGate.astro, DemoBanner.astro, Nav.astro.

Do:
1. Sign in: two buttons, "Explore as a teacher" and "Explore as a student". One line says
   this is a demo with no accounts.
2. Teacher dashboard, one screen: the class, each student's progress through the parts of
   Lesson 1, an Assign control that is visibly not live.
3. Student dashboard, one screen: progress per part, assigned items, bookmarks.
4. Both carry the "Demo data" label. Every name in mock.ts is made up. Lesson names and
   parts in mock.ts match the real Lesson 1 pages, and every lesson link opens one.
5. Once a role is set, the nav shows it and offers a way to switch.

Done when:
- on the built site: Sign in, teacher, dashboard, a lesson link, back, switch role,
  student dashboard, with no script error in npm run shots
- npm run build passes
- npm run shots -- p6-dash /signin/ /dashboard/teacher/ /dashboard/student/ and you have
  looked at each image at both widths
```

### Prompt 7: Roadmap and Team

```text
HelpingHand site, branch LZ-C5.2. Read docs/README.md first (Decisions, Rules
and Theme), and follow the Rules. Do not commit or push.
Prompt 1 must already be done.

Goal: the last two pages of the demo path are true and finished-looking.

Read: src/pages/roadmap.astro, src/pages/team.astro.

Do:
1. Team: four people with the names and roles in docs/README.md (Theme). A bio and a photo
   for each where the repo has them; otherwise a labelled placeholder (initials for the
   photo). The line "Founded at NYU Tandon, 2026, as a Semester-Long Design Project." once.
   Contact as a mailto link.
2. Roadmap: four phases as a timeline.
   1. Now: the kit and a static curriculum. Lesson 1 in draft, more lessons in progress.
   2. Accounts, classrooms, assignments, progress tracking, bookmarks.
   3. Community: project showcase, forum, questions and answers, shared docs and slides.
   4. An intermediate track and more mechanisms: gears, several motors, new fingers.
   Say plainly which parts of today's site are a demo of phase 2.

Done when:
- npm run build passes
- npm run shots -- p7-pages /roadmap/ /team/ and you have looked at each image
```
