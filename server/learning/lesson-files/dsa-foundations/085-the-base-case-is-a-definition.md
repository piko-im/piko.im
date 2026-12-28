title: The base case is a definition
slug: the-base-case-is-a-definition
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

The base case is not the part that stops the recursion. It is the part that decides what an answer is, and the ways function from the last lesson shows what one definition costs.

```python
def ways_wrong(n):
    if n <= 1:
        return n
    return ways_wrong(n - 1) + ways_wrong(n - 2)

for n in range(5):
    print(n, ways_wrong(n))
```

```text
0 0
1 1
2 1
3 2
4 3
```

Every answer from two upwards is one too small, because zero hours was defined as no way rather than one way. Standing still is a way of having filled zero hours.

Two fixes exist and they are not the same. Give the answer back at zero, which is correct and still exponential, or remember the answers you already computed, which is correct and linear.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def ways_cached(n):
    if n < 2:
        return n
    return ways_cached(n - 1) + ways_cached(n - 2)

print(ways_cached(20))
```

```text
6765
```

The first is a fix and the second is a technique, and knowing which one you did matters when someone asks why it is fast.

Write the wrong base case for a function you know, run it, and say which input goes wrong first. Then fix it with a definition rather than a patch.
