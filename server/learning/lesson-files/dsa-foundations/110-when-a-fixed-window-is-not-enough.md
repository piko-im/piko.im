title: When a fixed window is not enough
slug: when-a-fixed-window-is-not-enough
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

I am Aryan. A maximum cannot be updated the way a sum can. When the day that held the maximum leaves the window, you have no idea which day now holds it, so you recompute, and recomputing costs k per window and n times k over the week, which is quadratic when k is large.
The fix is a deque of indices whose values decrease from the front to the back.
```python
from collections import deque
 
def max_sliding(a, k):
    dq = deque()
    out = []
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            out.append(a[dq[0]])
    return out
 
print(max_sliding([1, 3, -1, -3, 5, 3, 6, 7], 3))   # [3, 3, 5, 5, 6, 7]
```
The deque is not storing the window. It stores the candidates for the maximum, and it throws away any index that a later, larger value has made irrelevant.
> A while inside a for is linear here because each index enters the deque once and leaves once, not because the inner loop happens to be short.
Put counters in the loop and run it on a hundred thousand numbers with a window of five hundred. Print the pushes, the pops from the back and the pops from the front, then check that their total is under twice the number of items.
