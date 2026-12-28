title: The grid, by hand and then as a recursion
slug: the-grid-by-hand-and-as-a-recursion
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

You are given a grid of prices. Start at the top left, finish at the bottom right, move only right or down, and find the cheapest path.

| 5 | 8 | 6 |
|---|---|---|
| 2 | 7 | 9 |
| 3 | 4 | 1 |

Work it out by hand before you read on. Along the top and down the right edge: 5 + 8 + 6 + 9 + 1 = 29. Along the left and the bottom: 5 + 2 + 3 + 4 + 1 = 15. The answer is 15. Every path here takes four moves, two downs and two rights, so every path visits five cells.

Now the recursion, because the recursion is the part you understand. Let cheapest(i, j) be the cheapest total from cell (i, j) to the corner.

```python
grid = [[5, 8, 6], [2, 7, 9], [3, 4, 1]]
def cheapest(i, j):
    if i == 2 and j == 2:
        return grid[i][j]
    d = cheapest(i + 1, j) if i < 2 else float("inf")
    r = cheapest(i, j + 1) if j < 2 else float("inf")
    return grid[i][j] + min(d, r)
print(cheapest(0, 0))  # 15
```

Standing on a cell costs the price of the cell plus the cheaper of going down and going right, and the base case is the corner.

Your turn. Add one more row to the grid and work out the answer by hand before you run the code. Then say the transition out loud in one sentence, the way you would say it in an interview. If the sentence needs the word and twice, you have not understood the transition yet.
