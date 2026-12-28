title: The queue empties in rings
slug: the-queue-empties-in-rings
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Breadth-first keeps its frontier in a queue, and a queue gives you a ripple. Put the start in, take it out, put its neighbours in, then theirs. The queue empties in rings, so the first time you reach a node you reached it by the shortest route there is. That is why this walk answers how many steps and depth-first does not.

```python
from collections import deque
g, dist, q = {0: [1, 2], 1: [0], 2: [0]}, {0: 0}, deque([0])
while q:
    u = q.popleft()
    for v in [x for x in g[u] if x not in dist]:
        dist[v] = dist[u] + 1
        q.append(v)
print(dist)
# {0: 0, 1: 1, 2: 1}
```

> The note I would put on that filter: a node is marked when it is queued, not when it is popped.

The dictionary is doing double duty as the distance record and the visited set, which is why the check is x not in dist instead of a separate set. That economy has a price: ask for a node the walk never reached and the key is missing, so the lookup raises instead of returning a number. None is the honest answer for not reached, and the error is what a caller who forgot gets. Decide which one your function promises before you write the caller.

Your turn: add a node 3 that only node 2 reaches, run it again, and say what the dictionary holds. Then delete node 2's edge and watch node 3 disappear from the answer rather than appear with a large number.
