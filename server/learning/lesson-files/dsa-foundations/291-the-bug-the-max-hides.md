title: The bug the max hides
slug: the-bug-the-max-hides
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The max in the merge line is the part that is easy to get wrong. Here is the same function with the max removed.

```python
def merge_buggy(intervals):
    intervals = sorted(intervals)
    out = []
    for start, end in intervals:
        if out and start <= out[-1][1]:
            out[-1][1] = end
        else:
            out.append([start, end])
    return out

print(merge_buggy([[1, 10], [2, 3]]))
print(merge_buggy([[1, 3], [2, 6], [8, 10], [15, 18]]))
```

```text
[[1, 3]]
[[1, 6], [8, 10], [15, 18]]
```

It turns 1 to 10 into 1 to 3, because the new range ends before the current one and it overwrites the end.

Look at the second line. On the four-range list the buggy version is right, which is why this bug ships. It only appears when a range is nested inside a longer one, and nested ranges are the case nobody types into an example.

> The bug is invisible on the input you would write by hand, and it lives in the one line that looks like tidying.

Your turn. Write three lists where the buggy version is wrong and one where it is right. Run both versions on all four and check your predictions. The list where it is right is the more useful of the two.
