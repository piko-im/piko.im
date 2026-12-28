title: A window that never changes size
slug: a-window-that-never-changes-size
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

I am Aryan. A window is two indices over a contiguous stretch of the week, and the fixed-size version is the easiest place to see the saving: the largest total of k consecutive days.
```python
def max_window_slow(a, k):
    best = None
    for i in range(len(a) - k + 1):
        s = sum(a[i:i + k])
        if best is None or s > best:
            best = s
    return best
 
def max_window(a, k):
    w = sum(a[:k])
    best = w
    for i in range(k, len(a)):
        w += a[i] - a[i - k]
        if w > best:
            best = w
    return best
 
nums = [2, 1, 5, 1, 3, 2]
print(max_window_slow(nums, 3))   # 9
print(max_window(nums, 3))        # 9
```
The slow version adds k numbers for every window. The window version adds the day coming in and subtracts the day going out, so each day enters once and leaves once and the work is about 2n whatever k is.
> When the window slides, the day leaving is at index i minus k, not the one just before the new day.
What this shape cannot do is worth knowing before you try it on something it does not fit. It needs every window the same size and a total you can update by adding one day and removing one. A sum and a count qualify. A median does not, and neither does a maximum, which needs the deque later in this chapter.
Run both versions on ten days of minutes and print the two answers. Then print the running total at every step of the fast one and check that each step is the one before plus the new day minus the day that left.
