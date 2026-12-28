title: The contract, and the schedule instead of the count
slug: the-contract-and-the-schedule
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The contract comes before any more code. Inputs are pairs of numbers with start less than end. The output is a count, not a schedule. Touching counts as non-overlapping, so a meeting ending at 4 and one starting at 4 can both be held. An empty list returns zero.

Write those four sentences down, because the third is a decision, and the code is only correct under the decision you wrote.

The count is rarely what you need. Here is the same rule returning the schedule.

```python
def chosen(intervals):
    intervals = sorted(intervals, key=lambda x: x[1])
    out = []
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            out.append((start, end))
            last_end = end
    return out

meetings = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]
print(chosen(meetings))
```

```text
[(1, 4), (5, 7), (8, 11), (12, 16)]
```

The rule builds one schedule, left to right, and never compares two schedules against each other.

> A count answers the exercise. The schedule answers the question the reader actually has.

Your turn. Write the four sentence contract for a problem you have already solved, then change one decision in it. Say which line of your code would have to change, and if no line changes, say why.
