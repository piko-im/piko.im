title: The shortest window that reaches the goal
slug: the-shortest-window-that-reaches-the
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

The window so far answered the longest stretch that stays valid. The same loop answers the opposite question: the shortest stretch of days whose total reaches a goal.
```python
def shortest_at_least(a, target):
    left = 0
    total = 0
    best = None
    for right, x in enumerate(a):
        total += x
        while total >= target:
            span = right - left + 1
            if best is None or span < best:
                best = span
            total -= a[left]
            left += 1
    return best
 
readings = [5, 1, 3, 5, 10, 7, 4, 9, 2, 8]
print(shortest_at_least(readings, 15))    # 2
print(shortest_at_least(readings, 20))    # 3
print(shortest_at_least(readings, 100))   # None
```
The window grows until the total reaches the goal, then shrinks while it still reaches it, and records the length after each shrink. Two, from the days 5 and 10. Three, from 7, 4 and 9.
> The shrink loop is where the answer is produced, not the cleanup after the real work.
The mistake to avoid is recording the length as soon as the total reaches the goal. You record the window before the shrink, and you are wrong every time it can be made smaller. The assumption to say out loud is that every day is at least zero: let one day be negative and growing the window can lower the total, so the reason the shrink loop stops disappears.
Trace the first call on paper, writing the total and the length at every shrink. Then run it and check each line of your trace.
