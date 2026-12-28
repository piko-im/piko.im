title: The shortest stretch that hits the goal
slug: the-shortest-stretch-that-hits-the-goal
kind: code
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

Margin tracks minutes studied per day and one goal for the week's push, and the reader wants the shortest run of consecutive days that gets them there, because a shorter run is the one they can still fit in.
This program reads a count n and a goal on the first line, then n daily minute totals on the second line. Print the length of the shortest run of consecutive days whose total reaches the goal, or none if the whole week does not.
Ten days of 5 1 3 5 10 7 4 9 2 8 with a goal of 15 give 2, from the days 5 and 10.
```python
# input:  10 15
#         5 1 3 5 10 7 4 9 2 8
# output: 2
```
The mistake to avoid is recording the length the moment the total reaches the goal, before the shrinking. That records a run that can still be made shorter, and it is wrong on almost every input where the run is not already tight.

```problem
slug: the-shortest-stretch-that-hits-the-goal
title: The shortest stretch that hits the goal
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin records minutes studied each day. Every day is at least zero. The reader wants the shortest run of consecutive days whose total minutes reach a goal. Input: the first line holds n and the goal, both integers, with 1 <= n <= 300 and 1 <= goal <= 1000. The second line holds n whole numbers, each between 1 and 1000, separated by spaces. Output: one integer, the length of the shortest run of consecutive days whose total is at least the goal. If the total of the whole week is below the goal, print none. Example: Input: 10 15 5 1 3 5 10 7 4 9 2 8 Output: 2
```

```solution python
import sys
first = sys.stdin.readline().split()
n, target = int(first[0]), int(first[1])
a = [int(x) for x in sys.stdin.readline().split()]
left = 0
total = 0
best = None
for right in range(n):
    total += a[right]
    while total >= target:
        span = right - left + 1
        if best is None or span < best:
            best = span
        total -= a[left]
        left += 1
print("none" if best is None else best)
```

```test sample
10 15
5 1 3 5 10 7 4 9 2 8
--- expected
2
```

```test sample
10 20
5 1 3 5 10 7 4 9 2 8
--- expected
3
```

```test sample
10 100
5 1 3 5 10 7 4 9 2 8
--- expected
none
```

```test hidden
1 1000
1
--- expected
none
```

```test hidden
1 5
5
--- expected
1
```

```test hidden
3 3
1 1 1
--- expected
3
```

```test hidden
300 1
1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000
--- expected
1
```

```hint
Grow the window on the right until the total reaches the goal.
```

```hint
Then shrink it from the left while the total still reaches the goal, recording the length each time.
```

```hint
Record the length inside the shrinking loop, not before it, and the last value you record is the shortest.
```
