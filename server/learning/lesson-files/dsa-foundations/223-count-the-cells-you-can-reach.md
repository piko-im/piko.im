title: Count the cells you can reach
slug: count-the-cells-you-can-reach
kind: code
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Your program counts how many open cells you can reach from a start, moving up, down, left and right through open cells only.

The first line holds R and C, the number of rows and columns. The next R lines each hold C characters, a dot for open and a hash for blocked. The last line holds sr sc, the start cell counted from zero, and that cell is always open.

Print one number: how many open cells are reachable from the start, counting the start itself.

Input:

```
5 5
.....
.###.
.#.#.
.#...
.....
0 0
```

Output:

```
19
```

The mistake to avoid is counting when you pop. If a cell can enter the stack more than once, counting at the pop counts it more than once, and the answer comes out larger than the grid. Mark a cell when you push it and count it there, so each cell is counted exactly once.

The second mistake is a total that starts at zero while the start cell is already in the stack. The start is a cell like any other, so the answer for a single open cell is 1, not 0.

```problem
slug: count-the-cells-you-can-reach
title: Count the cells you can reach
difficulty: medium
topic: graphs
time_limit_sec: 2
memory_mb: 256
```

```statement
You are given a grid of open and blocked cells and a start cell. Count how many open cells are reachable from the start by moving one cell up, down, left or right at a time, never stepping on a blocked cell. The start cell counts itself.

The first line of input holds two integers, R and C. The next R lines each hold C characters, a dot for an open cell and a hash for a blocked cell. The last line holds two integers, sr and sc, the start row and start column, counted from zero. The start cell is always open.

Limits: 1 <= R, C <= 40, so up to 1600 cells.

Print one integer: the number of open cells reachable from the start, including the start.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    R = int(data[0])
    C = int(data[1])
    grid = data[2:2 + R]
    sr, sc = int(data[2 + R]), int(data[3 + R])
    seen = {(sr, sc)}
    stack = [(sr, sc)]
    total = 0
    while stack:
        r, c = stack.pop()
        total += 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == "." and (nr, nc) not in seen:
                seen.add((nr, nc))
                stack.append((nr, nc))
    print(total)

main()
```

```test sample
5 5
.....
.###.
.#.#.
.#...
.....
0 0
--- expected
19
```

```test sample
3 3
...
...
...
1 1
--- expected
9
```

```test hidden
3 3
..#
..#
..#
0 0
--- expected
6
```

```test hidden
1 1
.
0 0
--- expected
1
```

```test hidden
3 3
.#.
###
.#.
1 1
--- expected
1
```

```test hidden
5 5
.....
.....
.....
.....
.....
0 0
--- expected
25
```

```test hidden
40 40
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
........................................
0 0
--- expected
1600
```

```hint
A stack and a queue both work here. The answer is the same; only the order of visiting changes.
```

```hint
Keep a set of cells you have already pushed, and check it before pushing a neighbour.
```

```hint
Start the count from the start cell itself, since it is open and you are standing on it.
```
