title: When the key is a tuple
slug: when-the-key-is-a-tuple
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Margin keeps each day's sessions in order, and the week view is those day lists merged into one. The merge is a heap of three items: the head of Monday, the head of Tuesday, the head of Wednesday.

```python
import heapq

lists = [[1, 4, 5], [1, 3, 4], [2, 6]]
h = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]
heapq.heapify(h)
out = []
while h:
    val, i, j = heapq.heappop(h)
    out.append(val)
    if j + 1 < len(lists[i]):
        heapq.heappush(h, (lists[i][j + 1], i, j + 1))
print(out)
```

That prints [1, 1, 2, 3, 4, 4, 5, 6]. The tuple holds the value, the index of the list, and the position inside it. The middle element is not a tie-breaker. It is there because a heap hands you a value and nothing else, and without the list index you cannot say which list to take the next value from.

> This is the failure I want you to meet once. Two sessions with the same priority and a dictionary as the payload raise TypeError, because the heap compares tuples element by element, and on a tie it reaches the dictionary and stops. Put a unique integer before anything that cannot be compared.

The cost is O(N log k) for N items across k lists, because the heap never holds more than k values.

On paper: add a fourth list, 1 and 9, to the merge above. The first pop takes a 1. Which value goes into the heap next, and which element of the tuple told you so?
