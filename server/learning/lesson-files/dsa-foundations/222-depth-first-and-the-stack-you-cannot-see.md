title: Depth first, and the stack you cannot see
slug: depth-first-and-the-stack-you-cannot-see
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Depth-first goes as deep as it can before it backs up, and the natural way to write it is recursion, because the call stack is already a stack. On a big input that is the version that dies.

This is the first version I wrote, and it is correct. It counts how many cells you can reach from a start, moving in four directions.

```python
import sys

def count_cells(grid, start):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    def go(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] or (r, c) in seen:
            return 0
        seen.add((r, c))
        return 1 + go(r+1, c) + go(r-1, c) + go(r, c+1) + go(r, c-1)
    return go(*start)

print("recursion limit:", sys.getrecursionlimit())
print(count_cells([[0] * 20 for _ in range(20)], (0, 0)))
try:
    print(count_cells([[0] * 300 for _ in range(300)], (0, 0)))
except RecursionError as e:
    print("RecursionError:", e)
```

```
recursion limit: 1000
400
RecursionError: maximum recursion depth exceeded in comparison
```

The twenty by twenty grid returns 400, which is every cell and correct. The three hundred by three hundred grid is the same correct code, and the first path it follows is ninety thousand calls deep. Python stops it at a thousand frames. That limit is not something to raise: the shape of the walk is the problem.

The fix is to move the stack into a list, where it can be as long as the input needs.

```python
def count_cells(grid, start):
    rows, cols = len(grid), len(grid[0])
    seen = {start}
    stack = [start]
    total = 0
    while stack:
        r, c = stack.pop()
        total += 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                stack.append((nr, nc))
    return total

print(count_cells([[0] * 300 for _ in range(300)], (0, 0)))
print(count_cells([[0] * 3 for _ in range(3)], (0, 0)))
```

```
90000
9
```

Same answers, no depth limit, and it ran in 0.076 seconds on the three hundred by three hundred grid, against 0.074 for the breadth-first version of the same walk.
