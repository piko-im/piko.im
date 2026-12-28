title: Build the rows separately
slug: build-the-rows-separately
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

Margin draws a week as a grid, one row per day and one column per session slot, and each row has to be its own list. This program reads one number n, builds an n by n grid of zeros, puts a 1 in the top left cell, prints the grid, then prints how many separate row objects it holds.

The trap is in how you build the rows:

```python
grid = [[0] * 3] * 3
grid[0][0] = 1
print(grid)
```

```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
```

Aryan has sat at midnight convinced the interpreter was broken, and so have I. It has never once been broken. The multiplication builds one row and repeats the reference to it three times, so there are not three rows. There is one row with three names, and writing into it writes into all three.

The mistake: multiplying a list of lists to make a table. Build each row separately, once per row, and one cell changes one row.

```problem
slug: a-grid-of-separate-rows
title: A grid of separate rows
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds one integer n, where 0 <= n <= 20.

Build an n by n grid of zeros, with each row a separate list. Write 1 into the cell at row 0, column 0. When n is 0 the grid is empty and there are no rows.

Print the grid, one row per line, with the numbers in a row separated by single spaces. After the last row, print the number of distinct row objects in the grid. When the whole input is empty, print nothing.

Three rows means three row objects. If the last line is 1, every row is the same list.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    grid = [[0] * n for _ in range(n)]
    if n:
        grid[0][0] = 1
    for row in grid:
        print(" ".join(str(v) for v in row))
    print(len({id(row) for row in grid}))

main()
```

```test sample
3
--- expected
1 0 0
0 0 0
0 0 0
3
```

```test sample
1
--- expected
1
1
```

```test sample
0
--- expected
0
```

```test hidden

--- expected

```

```test hidden
2
--- expected
1 0
0 0
2
```

```test hidden
4
--- expected
1 0 0 0
0 0 0 0
0 0 0 0
0 0 0 0
4
```

```test hidden
5
--- expected
1 0 0 0 0
0 0 0 0 0
0 0 0 0 0
0 0 0 0 0
0 0 0 0 0
5
```

```test hidden
20
--- expected
1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
20
```

```hint
If two rows are the same object, what happens to the second row when you write into the first?
```

```hint
Build the rows one at a time instead of repeating one row.
```

```hint
A comprehension that makes a new row for each position gives you separate rows. Count them with a set of id values.
```
