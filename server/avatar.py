"""The pixel avatar: one 32x32 sprite, drawn from layers of hand-placed pixels.

The art lives in static/avatar/sprites.json so the picker in the browser and
the SVG the server renders for the rest of the app cannot drift apart. Every
layer is a list of spans - (y, x0, x1, char) - and the chars are roles, not
colours: "p" is the layer's primary colour, "d" its shade, "o" the outline.

Nothing here touches the database or Flask. The route that serves an avatar
lives with the onboarding routes.
"""

import hashlib
import json
import os

GRID = 32
Y_OFFSET = 1        # one row of headroom above the tallest hat
SPRITE_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "static", "avatar", "sprites.json",
)

# Roles that are the same on every layer. Anything else ("p", "d", "l", "a",
# "s") comes from the layer's own palette.
FIXED = {
    "o": "#2a1a10",   # outline: the ink the rest of the app uses
    "w": "#fdf9f3",
    "k": "#241a14",
    "r": "#c2604f",
    "t": "#fdf9f3",
    "m": "#c9a24c",
}

def _load():
    with open(SPRITE_PATH, "r", encoding="utf-8") as fh:
        return json.load(fh)


DATA = _load()

# The order layers are painted in, straight from the sprite file: the browser
# draws from the same list, so the two renderers cannot disagree.
ORDER = tuple(DATA["order"])
SLOTS = {slot["key"]: slot for slot in DATA["slots"]}
SLOT_ORDER = [slot["key"] for slot in DATA["slots"]]
COLOUR_SLOTS = [k for k in SLOT_ORDER if SLOTS[k]["type"] == "colour"]


def shade(hex_colour, factor):
    """Lighten (factor > 1) or darken (factor < 1) a #rrggbb colour."""
    raw = hex_colour.lstrip("#")
    parts = [int(raw[i:i + 2], 16) for i in (0, 2, 4)]
    return "#%02x%02x%02x" % tuple(
        max(0, min(255, int(round(v * factor)))) for v in parts
    )


def seeded_spec(seed):
    """A whole avatar from a string, so a new account opens on a real face.

    Stable for the same seed: nothing random, no clock, no user row needed.
    """
    digest = hashlib.sha256(("piko-avatar:" + (seed or "")).encode()).digest()
    spec = {}
    for index, key in enumerate(SLOT_ORDER):
        options = SLOTS[key]["options"]
        # Accessories are the exception, not the rule: "None" carries a
        # weight so a random face usually has no glasses and no hat.
        weights = [option.get("weight", 1) for option in options]
        total = sum(weights)
        pick = digest[index % len(digest)] / 256.0 * total
        for option, weight in zip(options, weights):
            pick -= weight
            if pick < 0:
                spec[key] = option["id"]
                break
        else:
            spec[key] = options[-1]["id"]
    return spec


def tag(spec):
    """A short, stable fingerprint of a spec, for cache-busting the URL."""
    body = json.dumps(clean_spec(spec), sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(body.encode()).hexdigest()[:10]


def clean_spec(raw, fallback_seed=""):
    """Validate a spec from a request. Unknown ids fall back, never crash."""
    base = seeded_spec(fallback_seed)
    if not isinstance(raw, dict):
        return base
    spec = {}
    for key in SLOT_ORDER:
        options = SLOTS[key]["options"]
        valid = {option["id"] for option in options}
        value = raw.get(key)
        spec[key] = value if isinstance(value, str) and value in valid else base[key]
    return spec


def _layer_spans(slot, option):
    """Absolute spans for one sprite option, honouring anchor and mirror."""
    ax, ay = option.get("anchor") or slot.get("anchor") or (0, 0)
    spans = []
    for (y, x0, x1, ch) in option.get("px", []):
        spans.append((y + ay + Y_OFFSET, x0 + ax, x1 + ax, ch))
        if slot.get("mirror"):
            spans.append((y + ay + Y_OFFSET, GRID - 1 - (x1 + ax), GRID - 1 - (x0 + ax), ch))
    return spans


def _fill(spans):
    layer = {}
    for (y, x0, x1, ch) in spans:
        for x in range(x0, x1 + 1):
            if 0 <= y < GRID and 0 <= x < GRID:
                layer[(x, y)] = ch
    return layer


def _finish(layer, outline, shade_right):
    """Add the outline and the one-pixel shadow on the right edge of a layer."""
    if shade_right:
        for (x, y), ch in list(layer.items()):
            if ch == "p" and (x + 1, y) not in layer:
                layer[(x, y)] = "d"
    if not outline:
        return layer
    # Only the outside of a layer gets an outline. Flooding the empty space
    # from the border first means a hole inside a shape - the lens of a pair
    # of glasses, say - stays see-through instead of filling in solid.
    outside = set()
    edge = [(x, y) for y in (0, GRID - 1) for x in range(GRID)]
    edge += [(x, y) for x in (0, GRID - 1) for y in range(GRID)]
    stack = [cell for cell in edge if cell not in layer]
    while stack:
        cell = stack.pop()
        if cell in outside or cell in layer:
            continue
        outside.add(cell)
        x, y = cell
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < GRID and 0 <= ny < GRID:
                stack.append((nx, ny))
    out = dict(layer)
    for (x, y) in outside:
        if y >= GRID - 1:           # the shoulders are cropped, not outlined
            continue
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if (x + dx, y + dy) in layer:
                out[(x, y)] = "o"
                break
    return out


def _palette(slot, option, spec):
    """Role -> colour for one layer."""
    palette = dict(FIXED)
    primary = None
    source = slot.get("primary") or option.get("primary")
    if source:
        source_slot = SLOTS[source]
        chosen = next(o for o in source_slot["options"] if o["id"] == spec[source])
        primary = chosen["colour"]
    if primary is None:
        primary = option.get("colour")
    if primary:
        palette["p"] = primary
        palette["d"] = shade(primary, 0.80)
        palette["l"] = shade(primary, 1.16)
        palette["a"] = shade(primary, 1.55)
        palette["s"] = shade(primary, 0.62)
    palette.update(option.get("colours") or {})
    return palette


def compose(spec):
    """spec -> 32 rows of 32 colours (None where nothing is painted)."""
    spec = clean_spec(spec)
    grid = [[None] * GRID for _ in range(GRID)]

    for key in ORDER:
        if key == "base":
            option = DATA["base"]
            layer = _finish(_fill([(y + Y_OFFSET, x0, x1, ch) for (y, x0, x1, ch) in option["px"]]),
                            option.get("outline", False), option.get("shade", False))
            palette = dict(FIXED)
            skin = next(o for o in SLOTS["skin"]["options"] if o["id"] == spec["skin"])
            palette["p"] = skin["colour"]
            palette["d"] = shade(skin["colour"], 0.80)
            for (x, y), ch in layer.items():
                if palette.get(ch):
                    grid[y][x] = palette[ch]
            continue

        slot = SLOTS[key]
        if key == "background":
            option = next(o for o in slot["options"] if o["id"] == spec[key])
            for y in range(GRID):
                for x in range(GRID):
                    grid[y][x] = option["colour"]
            continue

        option = next(o for o in slot["options"] if o["id"] == spec[key])
        spans = _layer_spans(slot, option)
        if not spans:
            continue
        layer = _finish(_fill(spans), slot.get("outline", False), slot.get("shade", False))
        palette = _palette(slot, option, spec)
        for (x, y), ch in layer.items():
            colour = palette.get(ch)
            if colour:
                grid[y][x] = colour
    return grid


def svg(spec, scale=1, background=None):
    """The avatar as an SVG, one rect per run of equal pixels.

    Drawn at 32x32 and scaled with the shape edges crisp, so it stays pixel
    art at any size instead of turning into a blurry photograph of itself.
    """
    grid = compose(spec)
    size = GRID * scale
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" '
        'height="%d" shape-rendering="crispEdges">' % (GRID, GRID, size, size)
    ]
    if background:
        parts.append('<rect width="%d" height="%d" fill="%s"/>' % (GRID, GRID, background))
    for y in range(GRID):
        row = grid[y]
        x = 0
        while x < GRID:
            colour = row[x]
            if colour is None:
                x += 1
                continue
            run = 1
            while x + run < GRID and row[x + run] == colour:
                run += 1
            parts.append(
                '<rect x="%d" y="%d" width="%d" height="1" fill="%s"/>'
                % (x, y, run, colour)
            )
            x += run
    parts.append("</svg>")
    return "".join(parts)


def catalogue():
    """What the picker needs: every slot, its label and its options."""
    return {
        "grid": GRID,
        "order": list(ORDER),
        "slots": [
            {
                "key": slot["key"],
                "label": slot["label"],
                "type": slot["type"],
                "primary": slot.get("primary"),
                "outline": slot.get("outline", False),
                "shade": slot.get("shade", False),
                "mirror": slot.get("mirror", False),
                "anchor": list(slot.get("anchor") or (0, 0)),
                "options": [
                    {
                        "id": option["id"],
                        "label": option["label"],
                        "colour": option.get("colour"),
                        "weight": option.get("weight", 1),
                        "colours": option.get("colours"),
                        "px": option.get("px", []),
                        "anchor": list(option.get("anchor") or slot.get("anchor") or (0, 0)),
                    }
                    for option in slot["options"]
                ],
            }
            for slot in DATA["slots"]
        ],
    }
