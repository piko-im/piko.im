title: The convention that stops the bugs
slug: the-convention-that-stops-the-bugs
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search
unit_title: BINARY SEARCH
unit_position: 13
unit_level: beginner

I'm Aryan. I'm looking for where a new session belongs in a day already sorted by start time. The answer is one number, and getting it wrong is the classic binary search bug, so I fix the convention first.

Use a half-open range. lo starts at 0, hi at len(a), one past the last index. The range is everything from lo up to but not including hi, and the loop runs while lo is less than hi. Every branch moves lo past the middle or moves hi down to it, so the range shrinks and the loop ends.

When it ends, lo equals hi and points at the first index whose value is not less than the target. That is the lower bound, and it answers the search question, the insert question and the count question at once.

```python
def lower_bound(a, x):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo

print(lower_bound([1, 3, 3, 5, 8], 3))
print(lower_bound([1, 3, 3, 5, 8], 4))
print(lower_bound([1, 3, 3, 5, 8], 0))
print(lower_bound([1, 3, 3, 5, 8], 9))
```

```
1
3
0
5
```

The first line is the first 3, not the second. The second is where a 4 would go. The last is 5, one past the end, which is why hi starts at len(a) rather than len(a) minus one.

> Pick one convention and never mix it with the other. hi at len(a) with lo < hi and hi = mid belong together.

Trace the first call on paper before the next lesson: lo, hi, mid, the value there, and which bound moved. Then write the same four lines from memory on a blank page and run them against the list above for the values 1, 3, 4, 8 and 9. Five calls, five answers, and every one of them is a position rather than a yes or no, which is the difference between this search and the one you were taught at school.
