title: Merge sort, written out
slug: merge-sort-written-out
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

Merge sort is the sort to be able to write, because its cost comes out of the code instead of out of a table.

If the list holds one item or none, it is sorted. Otherwise split it in half, sort each half the same way, then merge the two sorted halves by taking the smaller front element each time.

Do it by hand on [5, 2, 4, 1]. Split into [5, 2] and [4, 1], then into four single items. Merge [5] with [2] for [2, 5], merge [4] with [1] for [1, 4], then merge those two: take 1, take 2, take 4, and the 5 is all that is left.

```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])
    right = merge_sort(a[mid:])
    out = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out.extend(left[i:])
    out.extend(right[j:])
    return out

print(merge_sort([5, 2, 4, 1]))
print(merge_sort([]))
print(merge_sort([2, 2, 1]))
```

```
[1, 2, 4, 5]
[]
[1, 2, 2]
```

The middle line tells you whether you wrote the base case or remembered it. A version that only checks for length one splits the empty list into two empty lists until Python stops it.

Halving takes log n levels, and at each level the merges touch every element once, so the total is n log n.

> The comparison that decides which front goes first decides whether equal items keep their order. Use <= and the merge is stable.

Predict the three lines above before you run them, then change <= to < in the merge and say which of the three outputs changes and why. Next, put a counter in the merge that increments on every comparison, run it on a thousand random integers, and print the count next to n times log base 2 of n. The two numbers should land within a few percent of each other, and that gap is the constant factor you cannot remove.
