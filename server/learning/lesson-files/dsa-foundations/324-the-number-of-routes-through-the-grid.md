title: The number of routes through the grid
slug: the-number-of-routes-through-the-grid
kind: code
position: 17
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Margin shows the week as a grid, days across and slots down, and marks the cells a fixed class already owns. A route starts at the top-left cell, ends at the bottom-right one, and moves only right or down, and it may never stand on a marked cell.

The plan reads two numbers, the rows and the columns, then one line per row, a dot for a free cell and a hash for a marked one. It prints the number of routes that reach the last cell.

A worked example. Three rows and three columns with the middle cell marked. An open grid of that size has six routes, four of them cross the middle, so it prints 2.

The mistake to avoid is the base case. The first cell is one route to itself, not zero, and a marked first cell is zero routes, not one. Every other cell in the first row or column is one only while nothing before it is marked.

> A cell's count is the count above it plus the count to its left, and a marked cell holds nothing.

```problem
slug: routes-through-the-grid
title: The number of routes through the grid
difficulty: medium
topic: dp
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds two integers, rows and cols, with 0 <= rows <= 30 and 0 <= cols <= 30. Each of the next rows lines holds one string of cols characters, a dot for a free cell and a hash for a marked cell.

A route starts at the top-left cell, ends at the bottom-right cell, and moves only right or down. Print the number of routes that never stand on a marked cell. A grid with no rows or no columns has no routes, so print 0.

Example, input:


3 3
...
.#.
...


Output:


2
```

```solution python
import sys
data = sys.stdin.read().split()
if not data:
    print(0)
else:
    rows = int(data[0])
    cols = int(data[1])
    grid = data[2:2 + rows]
    if rows == 0 or cols == 0:
        print(0)
    else:
        dp = [[0] * cols for _ in range(rows)]
        for i in range(rows):
            for j in range(cols):
                if grid[i][j] == '#':
                    dp[i][j] = 0
                elif i == 0 and j == 0:
                    dp[i][j] = 1
                else:
                    up = dp[i - 1][j] if i > 0 else 0
                    left = dp[i][j - 1] if j > 0 else 0
                    dp[i][j] = up + left
        print(dp[rows - 1][cols - 1])
```

```test sample
3 3
...
.#.
...
--- expected
2
```

```test sample
1 1
.
--- expected
1
```

```test sample
2 2
..
..
--- expected
2
```

```test hidden
0 0
--- expected
0
```

```test hidden
1 1
#
--- expected
0
```

```test hidden
3 3
...
...
...
--- expected
6
```

```test hidden
1 4
#...
--- expected
0
```

```test hidden
2 3
.#.
...
--- expected
1
```

```test hidden
30 30
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
..............................
--- expected
30067266499541040
```

```test hidden
3 4
...#
.#..
....
--- expected
3
```

```hint
What is the count for the first cell, and what is the count for a cell in the first row when nothing before it is marked?
```

```hint
The count for a cell is the count above it plus the count to its left, and a marked cell is zero.
```

```hint
Fill the table row by row, so the cell above and the cell to the left are both finished when you reach a cell.
```
