title: The queue that always knows what is due next
slug: the-queue-that-knows-what-is-due-next
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

I'm Pranjal. Aryan and I are building Margin, a study planner for one student's week. Margin asks one question more often than any other: what is due next, right now. The next one to deal with.

A heap is a complete binary tree stored in a flat list: every level full except the last, which fills from the left. That shape is what lets you skip pointers. The children of index i sit at 2i+1 and 2i+2, and the parent of i sits at (i-1)//2. The rule is that every parent is smaller than its children, and that rule alone puts the smallest value at index 0 without sorting anything.

```python
import heapq

h = []
for x in (5, 1, 3):
    heapq.heappush(h, x)
print(h)
print(h[0])
print(heapq.heappop(h))
print(heapq.heappop(h))
```

That prints [1, 5, 3], then 1, then 1, then 3. The array is not sorted, and it does not need to be. The 1 is smaller than both of its children, and that is the whole promise.

> Four-child heaps, meldable heaps and indexed priority queues all exist, and none of them is what you need first. Python's heapq is a min-heap on a plain list, and it covers everything in this chapter.

You cannot read the order off a heap, you cannot ask for the third smallest, and asking whether a session is in it costs a walk over everything.

Push four sessions with 5, 3, 8 and 1 minutes until due, in that order, and write down the array after each push. The last one walks from the end to the root in two swaps.
