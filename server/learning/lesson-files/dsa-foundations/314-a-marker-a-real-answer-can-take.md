title: A marker a real answer can take
slug: a-marker-a-real-answer-can-take
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

This is a correctness bug that looks like a slow program. A three by three grid of zeros, memoised twice: once with zero standing for a cell that has not been written, once with None.

```python
def calls_with(sentinel):
    memo = [[sentinel] * 3 for _ in range(3)]
    n = [0]
    def go(i, j):
        n[0] += 1
        if memo[i][j] != sentinel: return memo[i][j]
        memo[i][j] = 0
        if i < 2: go(i + 1, j)
        if j < 2: go(i, j + 1)
        return memo[i][j]
    go(0, 0); return n[0]
print(calls_with(0), calls_with(None))  # 19 13
```

The answers agree and the zero marker does six calls it did not need, because in this grid every real answer is zero. The cache stores a zero, reads it back as an empty page, and computes the cell again.

> A marker has to be a value no real answer can take. If any answer can equal it, the cache cannot tell a hit from a miss.

Your turn. Run the same two markers on a grid of ones, where no answer is zero. Predict both counts before you run them, then explain in one sentence why the marker stopped mattering. Then say what a cache would need to store instead of a value, if you wanted the marker question to go away entirely.
