title: The same idea on a grid with costs
slug: the-same-idea-on-a-grid-with-costs
kind: reading
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

A grid where every cell has a cost to enter it is a weighted graph, and you never build the graph.

Each cell is a node, each cell has up to four neighbours, and the weight of an edge is the cost of the cell you are entering. The algorithm does not care where its edges come from, so it runs on this shape without a single change. Margin's week is a grid like this if you read the rows as days and the columns as hours, and a lecture is a cell you cannot enter.

```python
grid = [[1, 1, 9, 1], [9, 1, 9, 1], [1, 1, 1, 9], [1, 9, 1, 1]]
r, c = 1, 1
for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
    nr, nc = r + dr, c + dc
    if 0 <= nr < 4 and 0 <= nc < 4:
        print((nr, nc), "costs", grid[nr][nc])
# (2, 1) costs 1
# (0, 1) costs 1
# (1, 2) costs 9
# (1, 0) costs 9
```

> The neighbours are generated when you need them, so the four lines above are the whole edge list of the grid.

Pranjal's rule for grid problems, and I have adopted it: stop the moment the goal comes out of the heap. Once it does, its cost is final, so stopping there is free, and on the four by four grid that is nine cells popped instead of sixteen.

Your turn: change one of the nines in the third row to a two and find the new cheapest route by hand before you run anything. Then run it and see whether you found the same seven cells. If your route differs, check whether you were counting the cost of the cell you started in.
