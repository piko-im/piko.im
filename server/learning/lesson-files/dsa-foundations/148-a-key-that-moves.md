title: A key that moves
slug: a-key-that-moves
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Margin indexes sessions by topic and start time, which works because a tuple cannot change. Hand the same job to an object whose fields can change and the entry becomes unreachable, with no error and no warning.

```python
class Session:
    def __init__(self, minutes):
        self.minutes = minutes
    def __hash__(self):
        return hash(self.minutes)
    def __eq__(self, other):
        return isinstance(other, Session) and self.minutes == other.minutes

s = Session(25)
index = {s: "focus block"}
s.minutes = 40
print(index.get(Session(25)), index.get(Session(40)))
```

That prints None None. The key went into the slot for hash(25). After the change, a lookup for 25 lands in the right slot but the key sitting there now claims to be 40, so it does not match. A lookup for 40 hashes somewhere else and finds nothing. The entry is still in memory and no lookup can reach it.

> A list as a key fails loudly instead: a dictionary assignment with [1, 2] as the key raises TypeError, unhashable type: list. I would rather have the loud failure than this quiet one.

Keys are immutable in practice not because the language is strict, but because a moving key has no home. If part of a key can change, leave it out of the hash and look that part up separately.

Margin's session index, on paper: write the class above with two fields, topic and start, and hash on both. Store one session, change its start time, then list every place a lookup for the old start could go wrong, including the case where a new session with the old start is added after the change. Finish by writing the tuple key that avoids the problem and saying what you give up when you use it.
