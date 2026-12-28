title: The meeting room
slug: the-meeting-room
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

You have a list of meetings with start and end times and one room. What is the largest number you can hold? Meetings cannot overlap, and one that ends at 4 frees the room for one that starts at 4.

The rule: sort by end time, then take every meeting that starts at or after the end of the last one you took.

```python
def max_meetings(intervals):
    intervals = sorted(intervals, key=lambda x: x[1])
    count = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count

meetings = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]
print(max_meetings(meetings))
```

```text
4
```

Eleven meetings and it prints 4. Say a number before you run it. The four are (1, 4), (5, 7), (8, 11) and (12, 16).

Your turn. Run the rule by hand on five meetings: (1, 3), (2, 5), (4, 8), (8, 9), (7, 10). Write the table before you run anything.
