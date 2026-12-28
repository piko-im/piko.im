title: Two ways to hold the same edges
slug: two-ways-to-hold-the-same-edges
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Two ways to store the same edges, and the choice decides what your code does cheaply for the rest of the chapter.

The adjacency list is a dictionary from a node to its neighbours. The adjacency matrix is a grid of zeros and ones where cell u,v says whether an edge joins u to v. The same three edges as a grid:

```python
edges = [(0, 1), (1, 2)]
mat = [[0] * 3 for _ in range(3)]
for u, v in edges:
    mat[u][v] = mat[v][u] = 1
print(mat)
# [[0, 1, 0], [1, 0, 1], [0, 1, 0]]
```

The grid answers are these two connected in one read, and charges for it with memory: V nodes cost V squared cells whether the graph holds two edges or two million. Walking a node's neighbours is the other half. The list hands you its degree, which is small on a road network. The matrix makes you scan a whole row for the same handful.

> A matrix is not wrong, it is a bet that the graph is dense, and most graphs you meet are not.

My rule for the choice, and it has not failed me yet: a list unless the graph is dense or the question is specifically are these two connected on a small graph. In an interview, say which one you chose and why, because the choice is the answer they are listening for.

Before you read on: that three by three grid spent nine cells to hold two edges. How many cells would it spend on a thousand nodes, and what does that number tell you about a dense graph?
