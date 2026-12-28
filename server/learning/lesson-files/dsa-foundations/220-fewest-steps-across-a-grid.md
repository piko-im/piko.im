title: Fewest steps across a grid
slug: fewest-steps-across-a-grid
kind: code
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

A grid of cells with some blocked is a graph, and this is the shape most breadth-first questions arrive in. Your program finds the fewest steps from one cell to another, moving up, down, left and right.

The first line holds R and C, the number of rows and columns. The next R lines each hold C characters: a dot for an open cell and a hash for a blocked one. The last line holds four numbers, sr sc gr gc, the start row, start column, goal row and goal column, all counted from zero. The start and goal are always open cells.

Print one number: the fewest steps from the start to the goal, where each move to a neighbouring open cell counts as one step. If no route exists, print -1. Standing on the goal already counts as zero steps.

Input:

```
5 5
.....
.....
.....
.....
.....
0 0 4 4
```

Output:

```
8
```

The mistake to avoid is counting cells instead of steps. A route through nine cells takes eight steps, and a program that returns the length of the path instead of the number of moves is wrong by one on every test that is not the trivial one. The second mistake is a function that walks off the end of the loop without printing anything when there is no route: the -1 has to be printed after the queue empties, not inside it.

```problem
slug: fewest-steps-across-a-grid
title: Fewest steps across a grid
difficulty: medium
topic: graphs
time_limit_sec: 2
memory_mb: 256
```

```statement
You are given a grid of cells. Some cells are open and some are blocked. Find the fewest steps from a start cell to a goal cell, moving one cell up, down, left or right at a time, and never stepping on a blocked cell.

The first line of input holds two integers, R and C, the number of rows and columns. The next R lines each hold C characters: a dot for an open cell and a hash for a blocked cell. The last line holds four integers, sr sc gr gc, the start row, start column, goal row and goal column. Rows and columns are counted from zero. The start and goal cells are always open.

Limits: 1 <= R, C <= 40, so up to 1600 cells.

Print one integer: the fewest number of moves from the start to the goal. If the goal cannot be reached, print -1. If the start and the goal are the same cell, print 0.
```

```solution python
import sys
from collections import deque

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    R = int(data[0])
    C = int(data[1])
    grid = data[2:2 + R]
    sr, sc, gr, gc = (int(x) for x in data[2 + R:6 + R])
    q = deque([(sr, sc, 0)])
    seen = {(sr, sc)}
    while q:
        r, c, d = q.popleft()
        if (r, c) == (gr, gc):
            print(d)
            return
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == "." and (nr, nc) not in seen:
                seen.add((nr, nc))
                q.append((nr, nc, d + 1))
    print(-1)

main()
```

```test sample
5 5
.....
.....
.....
.....
.....
0 0 4 4
--- expected
8
```

```test sample
5 5
..#..
..#..
..#..
..#..
..#..
0 0 4 4
--- expected
-1
```

```test hidden
1 1
.
0 0 0 0
--- expected
0
```

```test hidden
1 5
.....
0 0 0 4
--- expected
4
```

```test hidden
3 3
...
.#.
...
0 0 2 2
--- expected
4
```

```test hidden
3 3
...
###
...
0 0 2 0
--- expected
-1
```

```test hidden
5 5
.....
.###.
.#.#.
.#...
.....
0 0 4 4
--- expected
8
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
0 0 39 39
--- expected
78
```

```hint
A cell has at most four neighbours. Once you decide that, the grid is an adjacency list you never have to build.
```

```hint
Carry the distance with the cell in the queue, so a popped cell already knows how far it came.
```

```hint
Mark a cell when you queue it, not when you pop it, or the same cell enters the queue once per neighbour that touches it.
```
