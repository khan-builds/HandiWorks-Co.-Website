"""Draw the small finger under the homepage story's words from the homepage's own CAD data.

Run it from the repo root, after scripts/hand_motion.py has written a new hand into index.html:

    python3 scripts/finger_outline.py            # trace the finger and write it into index.html
    python3 scripts/finger_outline.py --check    # say whether index.html already holds it; write nothing

It needs Pillow (PIL) and nothing else: not the CAD, and not a browser.

What it draws. Under the story's words the homepage shows where the story is with one finger of
the hand, seen from its side, in four groups of parts: a group for each caption. That drawing is
not made by hand. This script reads the hand that scripts/hand_motion.py put in index.html
(HAND_INFO and HAND_MESH, between the HAND-DATA markers), takes the middle finger with the finger
straight, looks at it from its side with the palm side down (X toward the fingertip to the
right, Z out of the palm downward, so the finger curls down the page), and traces the outline
of each of its eight parts:

    housing   the module, with the carriage and the link that stand on it
    first     the first segment and its bar          (P and Q)
    middle    the middle segment and its bar         (S and R)
    tip       the fingertip                          (T)

It writes the eight outlines, in those four groups, as one small drawing between the two
FINGER-OUTLINE markers in index.html. One unit of the drawing is one millimetre of the finger,
and a part's outline is written in the finger's own millimetres (X along the finger, Z out of
the palm): the group round them all moves that origin into the drawing.

Why a part at a time. At the end of the story the page curls this finger, and it does so with
the same table that curls the hand beside it (the page's link(), which reads HAND_INFO's rows
and pivots). Every part turns about its own pin, so every part needs its own outline, and each
one that moves carries the name of its rows as data-link. Because the outlines are in the
finger's own millimetres, the page gives a part the turn and the shift from that table as they
are. The drawing's box is the straight finger's; the curled finger hangs below it.

How an outline is traced. Every triangle of the part is filled into a picture at PX pixels to
the millimetre; the edges between filled and empty pixels are followed into closed loops; each
loop is thinned until no point of it is more than TOLERANCE mm from the line through its
neighbours. Holes smaller than MIN_HOLE mm2 are filled (they vanish at the size it is shown),
which keeps the pin holes and the slot in the housing.

The page gives each group its colour, shows it when its caption begins and curls the finger at
the end: docs/README.md, "The row under the story's words".
"""

from __future__ import annotations

import base64
import gzip
import json
import math
import re
import struct
import sys
from pathlib import Path

from PIL import Image, ImageDraw

PAGE = Path(__file__).resolve().parent.parent / 'index.html'
SHOWN = 2            # the middle finger: the one the story takes out. The same number as SHOWN in the page.
GROUPS = [('housing', ['module', 'carriage', 'link']), ('first', ['P', 'Q']), ('middle', ['S', 'R']), ('tip', ['T'])]
PX = 8               # pixels of the tracing picture to a mm
PAD = 1.0            # mm of room round the finger in the drawing
TOLERANCE = 0.3      # mm: how far the drawn outline may stray from the traced one
MIN_HOLE = 6.0       # mm2: smaller holes are filled
MIN_ISLAND = 1.5     # mm2: smaller specks are dropped
START, END = '<!-- FINGER-OUTLINE: written by scripts/finger_outline.py from the hand above, do not edit by hand -->', '<!-- END FINGER-OUTLINE -->'


def read_hand(page: str):
    """The hand's description and its triangles, as scripts/hand_motion.py wrote them into the page."""
    info = json.loads(re.search(r'const HAND_INFO=(\{.*?\});\n', page, re.S).group(1))
    data = gzip.decompress(base64.b64decode(re.search(r"const HAND_MESH='([^']+)'", page).group(1)))
    corners = info['vertices'] * 10          # 10 bytes a corner: place (3 x int16), facing, colour
    places = struct.unpack_from(f'<{info["vertices"] * 5}h', data, 0)
    triangles = struct.unpack_from(f'<{info["indices"]}H', data, corners)
    return info, places, triangles


def side_view(info, places, triangles, bend: float = 0.0):
    """Each part of the shown finger as triangles seen from its side: {part: [x, z, x, z, ...]} in mm."""
    fingers, scale, centre = info['fingers'], info['unitsPerMm'], info['centre']
    seat = fingers['x'][SHOWN]

    def placement(part):
        """Where a link is with the carriage `bend` of the way along its travel: the page's link()."""
        if part == 'module':
            return 1.0, 0.0, 0.0, 0.0
        rows, pin = fingers['rows'][part], fingers['pivot'][part]
        at = min(max(bend, 0.0), 1.0) * (len(rows) - 1)
        j = min(int(at), len(rows) - 2)
        t = at - j
        a, b = rows[j], rows[j + 1]
        turn = math.radians(a[0] + (b[0] - a[0]) * t)
        c, s = math.cos(turn), math.sin(turn)
        px, pz = a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t
        return c, s, px - (c * pin[0] - s * pin[1]), pz - (s * pin[0] + c * pin[1])

    view = {}
    for body, first, start, count in info['chunks']:
        name = info['bodies'][body]
        if not name.startswith(f'finger{SHOWN}:'):
            continue
        part = name.split(':')[1]
        c, s, tx, tz = placement(part)
        flat = []
        for i in range(start, start + count):
            v = (first + triangles[i]) * 5
            x, z = places[v] / scale + centre[0] - seat, places[v + 2] / scale + centre[2]
            flat += [c * x - s * z + tx + seat, s * x + c * z + tz]
        view[part] = flat
    return view


def loops_of(mask):
    """Closed loops along the edges between filled and empty pixels, each with the filled side on its left."""
    px, (w, h) = mask.load(), mask.size
    filled = lambda x, y: 0 <= x < w and 0 <= y < h and px[x, y]
    leaving = {}                                   # a corner -> the corners its edges lead to
    for y in range(h):
        for x in range(w):
            if not px[x, y]:
                continue
            if not filled(x, y - 1): leaving.setdefault((x + 1, y), []).append((x, y))
            if not filled(x, y + 1): leaving.setdefault((x, y + 1), []).append((x + 1, y + 1))
            if not filled(x - 1, y): leaving.setdefault((x, y), []).append((x, y + 1))
            if not filled(x + 1, y): leaving.setdefault((x + 1, y + 1), []).append((x + 1, y))
    loops = []
    while leaving:
        start = at = next(iter(leaving))
        loop, before = [start], None
        while True:
            ends = leaving[at]
            if len(ends) == 1:
                to = ends[0]
            else:                                  # two blobs meet at this corner: stay with the one being walked
                dx, dy = at[0] - before[0], at[1] - before[1]
                left = (at[0] + dy, at[1] - dx)
                to = left if left in ends else ends[0]
            ends.remove(to)
            if not ends:
                del leaving[at]
            before, at = at, to
            if at == start:
                break
            loop.append(at)
        loops.append(loop)
    return loops


def area(loop):
    """Positive for a filled blob, negative for a hole in one (in the picture's own direction of walking)."""
    return -sum(loop[i][0] * loop[(i + 1) % len(loop)][1] - loop[(i + 1) % len(loop)][0] * loop[i][1] for i in range(len(loop))) / 2


def thinned(points, tolerance):
    """The loop with as few points as keep it within `tolerance` of itself (Douglas and Peucker's way)."""
    def run(pts):
        keep, todo = {0, len(pts) - 1}, [(0, len(pts) - 1)]
        while todo:
            a, b = todo.pop()
            (ax, ay), (bx, by) = pts[a], pts[b]
            dx, dy = bx - ax, by - ay
            length = math.hypot(dx, dy) or 1
            far, where = 0, a
            for i in range(a + 1, b):
                d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / length
                if d > far:
                    far, where = d, i
            if far > tolerance:
                keep.add(where)
                todo += [(a, where), (where, b)]
        return [pts[i] for i in sorted(keep)]
    far = max(range(len(points)), key=lambda i: (points[i][0] - points[0][0]) ** 2 + (points[i][1] - points[0][1]) ** 2)
    return run(points[:far + 1])[:-1] + run(points[far:] + [points[0]])[:-1]


def outlines(view, seat):
    """The drawing's size in mm, where the finger's own origin stands in it, and one path for each part.

    The picture is drawn palm side down: Z runs down it. A path is in the finger's own
    millimetres, X from the finger's seat and Z as it is.
    """
    xs = [x for flat in view.values() for x in flat[0::2]]
    zs = [z for flat in view.values() for z in flat[1::2]]
    left, right, low, high = min(xs) - PAD, max(xs) + PAD, min(zs) - PAD, max(zs) + PAD
    w, h = round((right - left) * PX), round((high - low) * PX)
    paths = {}
    for part, flat in view.items():
        mask = Image.new('1', (w, h), 0)
        pen = ImageDraw.Draw(mask)
        for i in range(0, len(flat), 6):
            pen.polygon([((flat[i + k] - left) * PX, (flat[i + k + 1] - low) * PX) for k in (0, 2, 4)], fill=1, outline=1)
        path = ''
        for loop in loops_of(mask):
            size = area(loop) / PX / PX
            if 0 < size < MIN_ISLAND or 0 > size > -MIN_HOLE:
                continue
            points = thinned([(x / PX, y / PX) for x, y in loop], TOLERANCE)
            if len(points) >= 3:
                path += 'M' + 'L'.join(f'{round(x + left - seat, 1):g} {round(y + low, 1):g}' for x, y in points) + 'Z'
        paths[part] = path
    return round(right - left, 1), round(high - low, 1), (round(seat - left, 2), round(-low, 2)), paths


def drawing(width, height, origin, paths, indent):
    """The drawing as the page holds it. The first group is shown from the start: the first caption is."""
    lines = [START, f'<svg class="story-steps" viewBox="0 0 {width:g} {height:g}" aria-hidden="true" focusable="false">',
             f'  <g fill-rule="evenodd" transform="translate({origin[0]:g} {origin[1]:g})">']
    for n, (_, parts) in enumerate(GROUPS):
        lines.append('    <g class="step on">' if n == 0 else '    <g class="step">')
        lines += [f'      <path d="{paths[part]}" />' if part == 'module' else f'      <path data-link="{part}" d="{paths[part]}" />' for part in parts]
        lines.append('    </g>')
    lines += ['  </g>', '</svg>', END]
    return ('\n' + indent).join(lines)


def main():
    page = PAGE.read_text()
    if START not in page or END not in page:
        sys.exit(f'index.html has no FINGER-OUTLINE markers. They stand round the <svg class="story-steps"> inside <div class="story-bar">:\n  {START}\n  {END}')
    info, places, triangles = read_hand(page)
    width, height, origin, paths = outlines(side_view(info, places, triangles), info['fingers']['x'][SHOWN])
    a, b = page.index(START), page.index(END) + len(END)
    indent = page[page.rfind('\n', 0, a) + 1:a]
    new = page[:a] + drawing(width, height, origin, paths, indent) + page[b:]
    print(f'The finger is {width - 2 * PAD:g} mm long and {height - 2 * PAD:g} mm tall from the side; '
          f'outlines of {", ".join(f"{part} {len(path)}" for part, path in paths.items())} characters.')
    if new == page:
        print('index.html already holds this drawing.')
    elif '--check' in sys.argv:
        sys.exit('index.html holds a different drawing: run this again without --check.')
    else:
        PAGE.write_text(new)
        print('Written into index.html.')


if __name__ == '__main__':
    main()
