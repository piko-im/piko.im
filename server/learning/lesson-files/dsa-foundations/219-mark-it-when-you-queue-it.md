title: Mark it when you queue it
slug: mark-it-when-you-queue-it
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

There is a version of the walk that looks more careful than the correct one, and it turns a linear algorithm into a slow one without changing a single answer. It marks a node when the node comes out of the queue, which reads as cautious: check it, then handle it.

```python
from collections import deque
g = {0: [1, 2], 1: [0, 2], 2: [0, 1]}
q, seen, pushes = deque([0]), {0}, 1
while q:
    u = q.popleft()
    for v in g[u]:
        if v not in seen:
            seen.add(v); q.append(v); pushes += 1
print(pushes)
# 3
```

> Marked at the moment it is queued, each node enters once. Marked at the moment it is dequeued, it enters once per edge pointing at it.

Three pushes on a triangle is the correct count. Move the mark to the pop and the same walk pushes four times, because the third edge finds the node already queued and queues it again. On a complete graph of a thousand nodes that is 999,001 pushes instead of a thousand, and every answer still comes out right, which is why the bug survives review.

The rule I would write above the code: mark a node the moment you queue it, never the moment you pop it. If you find yourself writing if u in seen: continue at the top of a breadth-first loop, you have already paid for the duplicate.

Your turn: move the mark to the pop in the snippet and print pushes again. Then add a fourth node joined to all three and say how many pushes each version makes before you run it.
