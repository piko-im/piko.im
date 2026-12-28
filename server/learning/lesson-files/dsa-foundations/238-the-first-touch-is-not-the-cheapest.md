title: The first touch is not the cheapest
slug: the-first-touch-is-not-the-cheapest
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Breadth-first with weights bolted on is the version that looks right and answers a question nobody asked.

In an unweighted graph the first touch of a node is its cheapest touch, because every route to it has the same number of steps. With weights that stops being true: the first arrival can be expensive and a later one cheap. The flag that says seen decides at the moment of discovery, and discovery is exactly the wrong moment.

```python
from collections import deque
adj = [[(1, 10), (2, 1)], [(3, 10)], [(4, 1)], [], [(3, 1)]]
dist, seen, q = [0, 9, 9, 9, 9], {0}, deque([0])
while q:
    u = q.popleft()
    for v, w in adj[u]:
        if v not in seen:
            seen.add(v); dist[v] = dist[u] + w; q.append(v)
print(dist)
# [0, 10, 1, 20, 2]
```

> A seen flag decides when a node is discovered. A cost table decides when it comes out of the heap.

Node 3 is one edge from the start and the code gives it twenty, because it went round through 1 before looking at the direct link. The correct list is [0, 10, 1, 3, 2], and the wrong one is wrong by seventeen hours.

The fix is not a patch on this loop. Stop deciding on the first touch and decide on the cheapest known cost instead, which means the queue becomes a heap and the seen flag becomes a settled flag. That is the previous three lessons, arriving from the other direction.

Your turn: run the snippet with the edge from 0 to 2 changed from 1 to 4, and write the list again. Then say which number is wrong now and why no extra pass over the same loop can repair it. Two minutes with the output in front of you will do more than another page of explanation.
