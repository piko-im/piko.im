title: Four walks, and that is most of graphs
slug: four-walks-and-that-is-most-of-graphs
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Almost every graph question you will meet is one of four walks wearing different clothes. A graph is a set of nodes and a set of edges, and an edge can have a direction, a weight, or neither.

Breadth-first from a start gives the fewest steps. Depth-first gives structure: reachability, the separate pieces, cycles. The same depth-first with an explicit list instead of recursion is for when the depth could be large. Kahn's algorithm is breadth-first over the work with nothing left to wait for, and it gives an order.

I am Aryan, and the first question I ask on any graph problem is the one worth copying: fewest steps, or cheapest total? Those are different answers on the same picture, and the second is a chapter away.

Count two things as you read the code. A pop is a node leaving the queue. An edge examination is the inner loop looking at one neighbour, and a correct walk pops each node once and examines each edge twice, so the cost is written O(V + E) with both letters kept.

```python
edges = [(0, 1), (1, 2), (2, 0)]
g = {}
for u, v in edges:
    g.setdefault(u, []).append(v)
    g.setdefault(v, []).append(u)
print(g, sum(len(x) for x in g.values()) // 2)
# {0: [1, 2], 1: [0, 2], 2: [1, 0]} 3
```

> The // 2 is not decoration: every undirected edge is written twice, so the sum of the degrees is twice the edge count.

Before you read on: on that three-edge graph, how many edge examinations does a full walk make, and why is it six rather than three? The answer is the doubling the code just printed.
