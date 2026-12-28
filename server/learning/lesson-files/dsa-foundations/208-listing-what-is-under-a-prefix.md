title: Listing what is under a prefix, in the right order
slug: listing-what-is-under-a-prefix
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

The useful version is returning the topics, and it is a short walk from the node you landed on: every node below it that carries the mark is a topic.

Children come out in the order they were created, so suggestions arrive in whatever order the topic list was loaded.

```python
node = {}
for w in ("care", "cart", "card", "car"):
    cur = node
    for ch in w:
        cur = cur.setdefault(ch, {})
    cur["#"] = True
print(list(node["c"]["a"]["r"].keys()))
```

That prints ['e', 't', 'd', '#'], which is the order those four topics were added, not alphabetical order. Aryan's version of the same function sorts at the end, and that is the fix I would ship: sorting k results costs k log k, which is small next to finding them.

The count has to be maintained, though. Insert car twice and every node on its path goes up by one, so the trie now claims four topics start with ca when three do. Decide at the door whether a trie is a set or a multiset. Both are fine, holding both at once is not.

On paper: insert care, cart, card, car, then write the list with_prefix returns for car and the list sorted() returns.
