title: A queue is not a list used at both ends
slug: a-queue-is-not-a-list
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

A queue takes work in the order it arrived. Margin's next-up list is one: the session that has been waiting longest runs first, and a printer does the same with jobs. Push at the back, pop at the front, first in first out.

The obvious Python implementation is a list with append and pop(0), and the obvious implementation is a trap. I drained a queue at three sizes, once each way, and the list column quadruples every time the input doubles while the deque column roughly doubles. The seconds are from one machine, and the growth is the part that repeats.

| items drained | list with pop(0) | deque with popleft |
|---|---|---|
| 10,000 | 0.0052 s | 0.0003 s |
| 20,000 | 0.0250 s | 0.0005 s |
| 40,000 | 0.1031 s | 0.0012 s |

```python
from collections import deque

q = deque()
q.append("a")
q.append("b")
print(q.popleft())
print(len(q))
```

That prints a, then 1.

> The count behind the first column is the one from the list chapter: removing the first element moves every remaining element one slot left, so draining n items moves n minus one, then n minus two, and so on, which totals n(n-1)/2. At 40,000 that is just under eight hundred million moves for a job the deque does in forty thousand.

A deque is fast at its ends and O(n) in the middle. If you find yourself writing q[500], you have chosen the wrong structure, and the cost is hidden inside a line that looks like a list index.

Margin's next-up list: a session arrives at the back and leaves from the front. On paper: write the list-backed version and the deque version side by side, and count the element moves in each when eight sessions are added and then drained one at a time. Then say which structure you would ship, and what would make you change your mind, including the case where the queue is short and the code has to stay simple.
