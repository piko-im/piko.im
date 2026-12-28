title: Building the queue from a list you already have
slug: building-the-queue-from-a-list
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Building the queue from a list is a different job from pushing sessions one at a time.

Pushing n items one at a time costs n log n. Heapifying an existing list costs n, because the bottom half of the array are leaves with nothing under them, and every level up does less work than the level below it.

| operation | cost |
|---|---|
| peek at the minimum | O(1) |
| push | O(log n) |
| pop the minimum | O(log n) |
| build a heap from n items with heapify | O(n) |
| search for an arbitrary value | O(n) |
| delete an arbitrary value | O(n) to find it, then O(log n) |

```python
import heapq

maxheap = []
for x in (5, 1, 3):
    heapq.heappush(maxheap, -x)
print(-heapq.heappop(maxheap))
```

That prints 5. For a max-heap you negate on the way in and undo it on the way out.

> I counted comparisons instead of seconds, because seconds move with the machine. On random input at 16,000 items heapify used 30,035 comparisons and the push loop used 36,604. On input that arrives in descending order the same two builds used 31,974 and 191,631.

Almost every push lands near the bottom of the heap, where it costs one or two comparisons, which is why a push loop looks linear until you feed it values that keep rising to the top.

So: heapify for a list you already have in memory, because it is one pass and cheaper even on random data. Pushes for a stream, because there is no list to heapify.
