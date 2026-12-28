title: Two dimensions, same trick
slug: two-dimensions-same-trick
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

The same idea covers rectangle totals on a grid, which is how Margin draws a month as weeks down and days across, and the reader asks for the total of a block of days.
A table where position i j holds the total of everything above and to the left of that cell turns a rectangle into four lookups.
```python
def build_prefix_2d(grid):
    rows, cols = len(grid), len(grid[0])
    p = [[0] * (cols + 1) for _ in range(rows + 1)]
    for i in range(rows):
        for j in range(cols):
            p[i + 1][j + 1] = grid[i][j] + p[i][j + 1] + p[i + 1][j] - p[i][j]
    return p
 
def rect_sum(p, r1, c1, r2, c2):
    return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1]
 
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
p = build_prefix_2d(grid)
print(rect_sum(p, 1, 0, 2, 1))   # 24
print(rect_sum(p, 0, 0, 2, 2))   # 45
```
> Every term in the build line is a cell, the strip above it, the strip to its left, or the corner both strips counted.
The four-term formula looks like something to memorise, and it is not. Draw a small grid, shade the rectangle you want, add the two big prefixes, subtract the overlap you counted twice, and put back the corner you subtracted twice.
Build the table for a three by three grid, then read a single cell and the whole grid from it. Then say, term by term, what the build line adds and what it takes back.
