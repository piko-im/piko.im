title: Two rules that sound sensible
slug: two-rules-that-sound-sensible
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Sorting by start time is the rule most people reach for, and it is wrong. The same loop with the start as the key gives a smaller answer on the same eleven meetings.

```python
def max_meetings_by_start(intervals):
    intervals = sorted(intervals, key=lambda x: x[0])
    count = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count

meetings = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]
print(max_meetings_by_start(meetings))
```

```text
3
```

Sorting by start takes (0, 6) first, because it starts earliest, and that one meeting blocks the three that fit inside it. Greedy is not wrong because it is greedy. It is wrong because it chose the wrong thing to be greedy about.

The other rule people reach for is shortest first, which sounds even more sensible and is also wrong.

```python
def max_meetings_by_length(intervals):
    intervals = sorted(intervals, key=lambda x: x[1] - x[0])
    count = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count

short = [(1, 4), (3, 5), (4, 7)]
print(max_meetings_by_length(short))
```

```text
1
```

By end time those three give 2. By shortest first, (3, 5) goes in and then nothing else fits, because it is the meeting that blocks the other two.

Your turn. Take the five meetings from the last lesson and sort them three ways: by end, by start, and by length. Take what fits in each order and write the three counts. If two orders tie, find a smaller list where they do not.
