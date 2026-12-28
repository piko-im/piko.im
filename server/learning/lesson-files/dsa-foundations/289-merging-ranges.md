title: Merging ranges
slug: merging-ranges
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The second shape worth memorising is the one you use on calendar data. Sort by start, then walk the list and merge a range into the previous one whenever it starts before the previous one ends.

```python
def merge(intervals):
    intervals = sorted(intervals)
    out = []
    for start, end in intervals:
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out

print(merge([[1, 3], [2, 6], [8, 10], [15, 18]]))
print(merge([[1, 4], [4, 5]]))
```

```text
[[1, 6], [8, 10], [15, 18]]
[[1, 5]]
```

The first list merges 1 to 3 with 2 to 6, because 2 sits inside 1 to 3. The second merges 1 to 4 with 4 to 5, because this version treats touching ranges as overlapping.

Your turn. Write the merge by hand on four ranges where one range sits entirely inside another. Say what your comparison does when the inner range ends before the outer one does.
