title: What a hash map actually does
slug: what-a-hash-map-actually-does
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

I'm Pranjal. Margin puts tags on sessions, and the question I ask most often is how many sessions carry this tag. A list would answer it by walking every session. A hash map answers it by computing where the answer must be, and that is the biggest speed change in this book for the amount of code it takes.

A hash function turns a key into an integer. The integer picks a slot in an array. The value lives in that slot. Two keys can land in the same slot, which is a collision, and the usual fix is a short list per slot, compared key by key.

```python
for key in ["a", "b", "i", "c"]:
    print(key, (ord(key) - 97) % 8)
```

That prints a 0, b 1, i 0, c 2. Four keys, three slots, and i lands on a because 8 modulo 8 is 0. Looking up i means comparing two keys in that slot, one more than looking up a.

On paper: hash the eight letters a to h into eight slots, then add i and say which slot collides and with what. Then add j, k and l, and write the bucket lengths after each one so the worst bucket is visible. Finish by writing the cost of a lookup for a key that lands in a bucket of three, and the cost for a key that lands in a bucket of one.
