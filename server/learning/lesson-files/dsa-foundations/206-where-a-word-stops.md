title: Where a word stops
slug: where-a-word-stops
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

A node with children is a prefix of something. A node with no children is the end of a word. Those two facts are not the same fact, and the case where they differ is the one that breaks code: car is a word and also the start of cart, card and care, so its node has children and a mark.

```python
t = {}
for w in ("cat", "car"):
    node = t
    for ch in w:
        node = node.setdefault(ch, {})
    node["#"] = True

def walk(prefix):
    node = t
    for ch in prefix:
        if ch not in node:
            return None
        node = node[ch]
    return node

print(walk("") is not None, "#" in walk(""), walk("ca") is not None)
```

That prints True False True. The empty prefix walks zero characters and lands on the root, and the root always exists, so every word starts with nothing and no word is nothing.

I counted the work rather than trusting the loop. Every insert cost exactly its own length, 27 steps for 27 characters across the eight words. A lookup for cards costs five steps because it walks c, a, r, d, s and dies on the s. A lookup for z costs one step, because the root has no z.

The reason do was free in the node count and still cost two steps: the steps are lookups that happen whether the node is new or old, and nodes are only created when a lookup fails. Sharing saves memory, not time.
