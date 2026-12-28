title: Two pointers, converging
slug: two-pointers-converging
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

Here is the problem that starts the chapter, and the slow answer most people write first: for a sorted list and a target, try every pair.
```python
def pair_sum_slow(a, target):
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] + a[j] == target:
                return (i, j)
    return None
 
print(pair_sum_slow([1, 3, 4, 6, 8, 11], 10))   # (2, 3)
```
| left | | right | | values | | sum | | move | |
|---|---|---|---|---|
| 0 | | 5 | | 1, 11 | | 12 | | right in | |
| 0 | | 4 | | 1, 8 | | 9 | | left up | |
| 1 | | 4 | | 3, 8 | | 11 | | right in | |
| 1 | | 3 | | 3, 6 | | 9 | | left up | |
| 2 | | 3 | | 4, 6 | | 10 | | found | |
Four moves and the answer is positions 2 and 3. Every move threw something away for good, and that is the saving: candidates are discarded in bulk rather than tested one at a time. When the sum is too small, the left value cannot pair with anything left, because every remaining partner is no bigger than the one that just failed. The walk stops when the indices meet, so it is at most n minus one steps.
Write pair_sum from the table without looking at the code above, then run it on a list of ten sorted numbers with a target that has no answer. Count the moves your version makes on the way to saying none, and check that the count never exceeds the number of items.
