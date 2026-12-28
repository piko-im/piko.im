title: The day the week balances
slug: the-day-the-week-balances
kind: code
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

Margin looks for a day where the minutes before it equal the minutes after it, because a reader who has studied evenly on both sides of a day wants to know where the middle was.
This program reads a count n on the first line, then n daily totals on the second line. Print the leftmost index where the total of the days before it equals the total of the days after it, counting from zero, or -1 if no such day exists.
The week 1 7 3 6 5 6 balances at index 3, where 11 minutes sit on each side.
```python
# input:  6
#         1 7 3 6 5 6
# output: 3
```
The mistake to avoid is recomputing both sides for every day, which is quadratic and easy to write. You need the week's total once and one running number as you walk, and no array at all. The other mistake is the first day: an empty left side sums to zero, so a week whose first day is followed by days that cancel out balances at index 0.

```problem
slug: the-day-the-week-balances
title: The day the week balances
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Given the minutes recorded for each day, find the leftmost day where the minutes before it equal the minutes after it. The day itself belongs to neither side. Input: the first line holds n, with 1 <= n <= 300. The second line holds n whole numbers between -100 and 100, separated by spaces. Output: one integer, the leftmost index that balances, or -1 when no day does. An empty side counts as zero. Example: Input: 6 1 7 3 6 5 6 Output: 3
```

```solution python
import sys
n = int(sys.stdin.readline())
a = [int(x) for x in sys.stdin.readline().split()]
total = sum(a)
left = 0
answer = -1
for i, x in enumerate(a):
    if left == total - left - x:
        answer = i
        break
    left += x
print(answer)
```

```test sample
6
1 7 3 6 5 6
--- expected
3
```

```test sample
3
1 2 3
--- expected
-1
```

```test sample
3
2 1 -1
--- expected
0
```

```test hidden
1
0
--- expected
0
```

```test hidden
1
5
--- expected
0
```

```test hidden
300
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
--- expected
0
```

```test hidden
5
1 1 1 1 1
--- expected
2
```

```test hidden
4
-1 -1 -1 -1
--- expected
-1
```

```test hidden
2
0 0
--- expected
0
```

```hint
Add the whole week up once.
```

```hint
As you walk, keep the total of the days you have already passed.
```

```hint
A day balances when the running total equals the whole week minus the running total minus the day itself.
```
