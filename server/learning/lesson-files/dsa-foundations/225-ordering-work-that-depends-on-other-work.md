title: Ordering work that depends on other work
slug: ordering-work-that-depends-on-other-work
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Kahn's algorithm is a breadth-first walk over the work that has nothing left to wait for. Count the incoming edges of every node, which is how many prerequisites it has. Start with the nodes at zero. When you take a node out of the queue, decrement the count of everything it points to, and anything that reaches zero joins the queue. If you finish with fewer nodes in your order than you started with, there is a cycle and no order exists.

```python
from collections import deque

def topo_order(graph):
    indeg = {u: 0 for u in graph}
    for u in graph:
        for v in graph[u]:
            indeg[v] = indeg.get(v, 0) + 1
    q = deque([u for u in indeg if indeg[u] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == len(indeg) else None

course = {0: [1, 2], 1: [3], 2: [3], 3: []}
print(topo_order(course))
print(topo_order({0: [1], 1: [0]}))
print(topo_order({}))
```

```
[0, 1, 2, 3]
None
[]
```

The None on the second line is a cycle: two courses that require each other, neither ever reaching zero prerequisites, so the queue empties with nodes still unplaced. That None is the answer the problem wants, and it is better than a wrong order.

The empty graph is the edge case that catches people: no tasks, so an empty order is correct. I write the last line as a comparison for that reason, since return order or None turns the empty list into None and reports a cycle where there is none.
