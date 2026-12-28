title: A memory in three lines
slug: a-memory-in-three-lines
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

The fix is three lines, and it wraps the recursion you already wrote: before computing a state, check whether it is known, return it if it is, and compute and store it if it is not.

```python
grid = [[5, 8, 6], [2, 7, 9], [3, 4, 1]]
memo = {}
def cheapest(i, j):
    if (i, j) in memo: return memo[(i, j)]
    d = cheapest(i + 1, j) if i < 2 else float("inf")
    r = cheapest(i, j + 1) if j < 2 else float("inf")
    memo[(i, j)] = grid[i][j] + (0 if (i, j) == (2, 2) else min(d, r))
    return memo[(i, j)]
print(cheapest(0, 0))  # 15
```

Same answer, and this time every cell is computed once: nine cells, nine answers, no repeated work.

The one decision that matters is the value that means not computed yet. It has to be a value no real answer can take, or the program cannot tell a cache hit from an answer. In this grid a path sum can be zero, so zero is not safe, and the code asks whether the key is in the dictionary at all. Fibonacci answers are positive, so minus one works, which is why minus one turns up as the empty marker in so much code you will read.

Your turn. Run the memoised version with zero as the marker on a three by three grid of zeros and count the calls. Then run it with None and count again. Write both numbers down before you run anything. The difference is the cost of a marker that a real answer can take, and it is larger than it looks.
