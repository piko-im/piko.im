title: The hash function decides the cost
slug: the-hash-function-decides-the-cost
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

O(1) is an average, not a promise, and the average is the hash function's doing rather than the map's. Give a dictionary a lazy hash and it becomes a list with extra steps, quietly, while every line of your code still looks right.

```python
keys = ["ant", "bat", "cat", "dog", "eel"]
slots = {}
for k in keys:
    slots.setdefault(len(k), []).append(k)
print(slots)
```

That prints {3: ['ant', 'bat', 'cat', 'dog', 'eel']}, which is every key in one bucket, because every key has three letters. That is what a hash of len does to English.

> I built a small map with 1,024 slots and 5,000 keys, once with Python's hash and once with len. Building took 0.0024 s against 0.2502 s, lookups took 0.0017 s against 0.1624 s, and the bad map put 4,000 keys in one bucket. The seconds are from one machine, so read the ratio.

The worst case is not decoration. If every key lands in one slot, every lookup walks the bucket, which is O(n). Python randomises string hashing per process so an attacker cannot build that input on purpose. Your own class with a lazy hash will do it by accident.

Margin tags are strings from a text field, which is exactly the input a lazy hash collapses. On paper: write down three tags that would collide under a hash of the first letter, and say what the bucket looks like after a thousand of them. Then write the same three tags under Python's hash and say how many buckets they land in. Finish by naming the property the good function has that the lazy one does not, in one sentence.
