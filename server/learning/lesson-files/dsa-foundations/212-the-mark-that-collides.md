title: The mark that collides with a real character
slug: the-mark-that-collides
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

The end marker is a character your words cannot contain, and that assumption is the whole marker. Break it and the trie starts reporting words that were never inserted, without raising anything.

```python
t = {}
for w in ("c#",):
    node = t
    for ch in w:
        node = node.setdefault(ch, {})
    node["#"] = True
print("#" in t["c"])
```

That prints True, and it is the bug. The word c# was inserted, so the node for c has a child key that is the character #. The lookup for c then asks whether that node contains the key #, finds it, and answers that c is a word.

> This is the failure I want you to meet once, because the input is not rare. Hashtags, chemical names, chess notation and anything a user typed can contain a hash.

The fix is to stop using a key as the marker. Give each node a children dictionary and a boolean, and the marker cannot collide with data because it is not data.

The rule to keep: a marker is only a marker if the alphabet cannot produce it, and you rarely know the alphabet of a string a user typed.
