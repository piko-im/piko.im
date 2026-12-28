title: Fill the table, not the tree
slug: fill-the-table-not-the-tree
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Every memoised program is a table being filled, and the recursion only decides the order. Once you see the table, you can fill it with loops and drop the recursion.

```python
grid = [[5, 8, 6], [2, 7, 9], [3, 4, 1]]
best = [[0] * 3 for _ in range(3)]
for i in range(2, -1, -1):
    for j in range(2, -1, -1):
        d = best[i + 1][j] if i < 2 else float("inf")
        r = best[i][j + 1] if j < 2 else float("inf")
        best[i][j] = grid[i][j] + (0 if (i, j) == (2, 2) else min(d, r))
print(best[0][0])  # 15
```

Nine cells, nine additions, no recursion and no cache to inspect.

The loops run backwards because a cell needs the cell below it and the cell to its right, and those have to be filled first. Get that order wrong and the program still runs, still prints a number, and the number is wrong: the start cell reads a cell that was never written, takes its zero as a real cost, and walks off along the top row.

Your turn. Take the loop version and print the whole table after it finishes, not just the first cell. Check every number against the recursion by hand on the three by three grid. Then break the loop order on purpose and find the first cell that goes wrong. Being able to say which cell and why is the skill this lesson is asking for.
