title: Quicksort and the input that kills it
slug: quicksort-and-the-input-that-kills-it
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

I'm Aryan. Quicksort picks a pivot, puts everything smaller on one side and everything larger on the other, then sorts each side the same way. On random input it is n log n and fast in practice. On input that arrives in order it is the worst sort in this chapter.

```python
def quicksort(a):
    if len(a) <= 1:
        return a
    pivot = a[0]
    smaller = [x for x in a[1:] if x < pivot]
    same = [x for x in a[1:] if x == pivot]
    larger = [x for x in a[1:] if x > pivot]
    return quicksort(smaller) + [pivot] + same + quicksort(larger)

print(quicksort([5, 2, 4, 1, 3]))
print(quicksort([1, 2, 3, 4, 5]))

try:
    quicksort(list(range(2000)))
except RecursionError as e:
    print("RecursionError:", e)
```

```
[1, 2, 3, 4, 5]
[1, 2, 3, 4, 5]
RecursionError: maximum recursion depth exceeded in comparison
```

The second call is already sorted, and that is the problem. With the first element as the pivot, every level splits into a piece of size zero and a piece of size n minus one. That is n levels instead of log n, so the work is n squared and the recursion goes n deep. I ran the two thousand item call and Python's stack gave up at it.

The same shape shows up in a search tree built from sorted inserts and in a recursive grid walk. The code is right and the shape of the input decides whether it survives.

> Sorted data is what a database, a log file, or last week's list with three rows appended gives you. Random pivots or the median of three make the bad split unlikely instead of certain.

Run the sorted call with 900 items instead of 2000 and say what changes. Then run it with two thousand identical values and predict which of the two failures you get before you see it. Last, pick a random pivot instead of the first element and run the sorted case again, at 2,000 and then at 20,000 items, so you have watched the fix work on the input that broke the version above.
