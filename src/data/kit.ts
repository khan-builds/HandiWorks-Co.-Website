/** What one hand is made of and what a classroom needs besides. The Kit and For teachers both
    read this, so the two pages cannot disagree.
    Sources: the team's cost table of 2026-11-24 (the bought parts; the prices themselves are
    in compare.ts), the team's final poster (the circuit), and the CAD notes on the build
    machine (the printed parts and their sizes, SLDP CAD, Final v3). Add nothing that is not in
    one of those. */

/* Whether a kit arrives with its parts already printed is not decided, so the site says
   "printed" or "bought" and does not say by whom. */
export const printed = [
  { item: 'Four finger modules', note: 'Each is a three-segment finger on its own motor housing.' },
  { item: 'Thumb module', note: 'It swings across the palm and curls, on two motors.' },
  { item: 'Palm', note: 'One part with a socket for each finger module.' },
  { item: 'Electronics housing', note: 'A plate for the boards, a curved shell that is the back of the hand, and an end cap.' },
];

/* What each bought part does. Since 2026-11-29 The Kit prints these notes in its cost table,
   in a "What it does" column, and no longer as a second list of the same parts. `item` is
   therefore the part's name as the cost table has it (`cost.rows` in compare.ts): the two are
   matched by that name, so change them together.
   `qty` 0 means the cost table gives no count and no price: it keeps these under its
   contingency. The Kit shows them as two rows of the table that say so.
   The hand has two push buttons (the circuit on the final poster) and Lesson 1 wires one of
   them (its materials list). Until 2026-11-29 the note said both were used from the first
   lesson, which Lesson 1 contradicted. */
export const bought = [
  { item: 'Arduino Mega 2560', qty: 1, note: 'The small programmable board that runs the hand.' },
  { item: 'Adafruit Motor Shield', qty: 2, note: 'Each one switches three motors on and off.' },
  { item: 'DC motor', qty: 6, note: 'One in each finger, two in the thumb.' },
  { item: 'Battery', qty: 1, note: '7.2 V. It powers the motors.' },
  { item: 'IMU (tilt sensor)', qty: 1, note: 'So the hand can tell which way it is being held.' },
  { item: 'Push buttons and wiring', qty: 0, note: 'Two buttons give control by hand. Lesson 1 uses one.' },
  { item: 'Screws and nuts', qty: 0, note: 'Small metric screws (M3) hold nearly everything together.' },
];
/* The cost table's two rows that are not bought parts. Until 2026-11-30 both notes were
   clauses of The Kit's paragraph beside the table ("the plastic for the printed parts, and a
   fifth on top for what is not listed yet"); the table now says each once, in its own row. */
export const PRINTS = { item: '3D prints', note: 'The plastic for the printed parts.' };
export const CONTINGENCY_NOTE = 'A fifth on top for what is not listed yet.';

/* What a classroom needs that is not part of the hand. The print sizes are the current
   design's largest parts: the electronics plate, 155 x 176 mm on the bed, and the shell,
   144 mm tall. Whether anything has to be soldered is the team's to confirm: it is not here. */
export const needs = [
  { item: 'A 3D printer', note: 'Ordinary PLA plastic, the common kind for 3D printers, with no support material (extra plastic that props a part up while it prints). The largest part of the current design is about 16 × 18 cm, and the tallest stands 14.5 cm.' },
  { item: 'A computer', note: 'With the free Arduino IDE (the program that uploads code to the board), a CAD tool such as Tinkercad (for drawing parts in 3D), and a USB cable to the Arduino.' },
  { item: 'Small hex keys', note: 'L-shaped keys, also called Allen keys, for the screws.' },
];

/** One hand for a group of four (Lingbo, 2026-11-24), so a class of 24 needs six. */
export const GROUP = 4;
export const CLASS_SIZE = 24;
