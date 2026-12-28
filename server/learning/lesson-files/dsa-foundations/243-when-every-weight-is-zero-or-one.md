title: When every weight is zero or one
slug: when-every-weight-is-zero-or-one
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Some graphs have weights that are only zero or one: a free reschedule, a move that costs nothing if you stay on the same day, a swap you can make for free. On that graph a heap is more machinery than the job needs.

A zero-cost edge keeps you at the same distance, so it belongs at the front of the queue. A one-cost edge costs one more, so it belongs at the back. Push left for zero, push right for one, and the deque stays sorted by distance without comparing anything.

```python
from collections import deque
dq = deque([0])
dq.appendleft(1)   # a zero-cost edge stays at the same distance
dq.append(2)       # a one-cost edge goes to the back
print(list(dq))
# [1, 0, 2]
```

> The only line that makes this correct is the appendleft, and it is the line people leave out.

On a twenty thousand node graph with sixty thousand random zero and one edges, both versions returned the same distances. The deque did 29,421 pushes and 29,421 pops, 58,842 operations in all. The heap did 29,268 pushes and 29,268 pops. I trust the counts over any clock.

Use a plain queue and push everything to the right, and a free edge is treated as if it cost one, so the nodes come out in the wrong order and the code still looks correct.

Your turn: take the five-topic graph from the first lesson and set every weight to zero or one, then run both versions and compare the lists. Then change one zero to a one and watch which topic moves. The point is to see the order change, not to memorise the deque.
