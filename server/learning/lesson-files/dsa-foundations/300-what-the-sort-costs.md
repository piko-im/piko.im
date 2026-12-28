title: What the sort costs
slug: what-the-sort-costs
kind: reading
position: 18
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The brute force tries every subset, which is 2 to the n, and that is why nobody ships it: ten meetings is 1,024 subsets, eighteen is 262,144, and twenty-five is 33 million. Greedy on the same problem is a sort and one pass.

The sort is where the work is, and it is worth counting rather than calling it n log n and moving on. A merge sort counts its comparisons as it goes.

```python
def sort_count(meetings):
    if len(meetings) <= 1:
        return meetings, 0
    mid = len(meetings) // 2
    left, a = sort_count(meetings[:mid])
    right, b = sort_count(meetings[mid:])
    out = []
    i = j = 0
    compares = a + b
    while i < len(left) and j < len(right):
        compares += 1
        if left[i][1] <= right[j][1]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out.extend(left[i:])
    out.extend(right[j:])
    return out, compares

pairs = [(7, 9), (2, 5), (9, 12), (1, 4), (5, 6)]
ordered, compares = sort_count(pairs)
print(ordered, compares)
```

```text
[(1, 4), (2, 5), (5, 6), (7, 9), (9, 12)] 8
```

8 comparisons for five meetings, and the count grows as n log n: about ten thousand at a thousand meetings, and about a hundred and seventy times that at a hundred thousand. The pass after the sort is one comparison per meeting.

Your turn. Run the counter on lists of ten, a hundred and a thousand meetings and write the three counts. Say whether doubling the input doubled the work, and what that tells you about the sort.
