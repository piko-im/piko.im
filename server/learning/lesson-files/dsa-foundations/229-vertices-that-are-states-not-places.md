title: Vertices that are states, not places
slug: vertices-that-are-states-not-places
kind: reading
position: 15
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

You have a lock with four dials, each showing a digit from 0 to 9. One move turns one dial by one, and the 9 wraps round to the 0. Some combinations are blocked and you cannot land on them. How many moves does it take to get from 0000 to 6666?

```python
from collections import deque

def turns(start, target, blocked):
    start = tuple(start); target = tuple(target)
    blocked = set(map(tuple, blocked))
    if start in blocked or target in blocked:
        return -1
    q = deque([(start, 0)])
    seen = {start}
    while q:
        state, d = q.popleft()
        if state == target:
            return d
        for i in range(4):
            for step in (1, -1):
                nxt = list(state)
                nxt[i] = (nxt[i] + step) % 10
                nxt = tuple(nxt)
                if nxt in blocked or nxt in seen:
                    continue
                seen.add(nxt)
                q.append((nxt, d + 1))
    return -1

print(turns((0,0,0,0), (6,6,6,6), []))
print(turns((0,0,0,0), (6,6,6,6), [(6,6,6,5)]))
print(turns((0,0,0,0), (9,9,9,9), [(0,0,0,1), (0,0,0,9)]))
print(turns((0,0,0,0), (0,0,0,0), []))
```

```
16
16
4
0
```

The first answer is not twenty-four. Six forward on each of four dials is twenty-four moves, and four backward is sixteen, because the 9 wraps to the 0 and the short way round is shorter on every dial. The second is unchanged when one blocked state sits next to the target, because the walk finds another way in. The third is the interesting one: both states one move from the start are blocked, so the lock has to turn another dial first and come back, and it still costs four. The last is zero, a start that is already the target.

The moment a problem talks about states, moves and a target, you have a graph whether or not anyone drew one.
