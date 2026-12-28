title: Stretches that add up to the goal
slug: stretches-that-add-up-to-the-goal
kind: code
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

Margin asks a question the week cannot answer with a window: how many stretches of consecutive days add up to exactly this goal, when some days can be negative because a session was cancelled.
This program reads a count n and a goal on the first line, then n daily totals on the second line, which may include negative numbers. Print how many stretches of consecutive days add up to the goal.
The week 1 1 1 with a goal of 2 has two such stretches, and the week 1 -1 1 with a goal of 1 has three.
```python
# input:  3 2
#         1 1 1
# output: 2
```
The mistake to avoid is reaching for a sliding window because the word stretch is in the question. With a negative day, shrinking no longer lowers the total, and the window walks past stretches it should have counted. The other mistake is leaving the zero out of the dictionary, which loses every stretch that starts on the first day.

```problem
slug: stretches-that-add-up-to-the-goal
title: Stretches that add up to the goal
difficulty: medium
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin records a total of minutes for each day, and a cancelled session can make a day negative. Count the stretches of consecutive days whose totals add up to the goal. Input: the first line holds n and the goal, with 1 <= n <= 300 and -1000 <= goal <= 1000. The second line holds n whole numbers between -100 and 100, separated by spaces. Output: one integer, the number of stretches of consecutive days whose total is exactly the goal. Example: Input: 3 2 1 1 1 Output: 2
```

```solution python
import sys
first = sys.stdin.readline().split()
n, k = int(first[0]), int(first[1])
a = [int(x) for x in sys.stdin.readline().split()]
seen = {0: 1}
running = 0
total = 0
for x in a:
    running += x
    total += seen.get(running - k, 0)
    seen[running] = seen.get(running, 0) + 1
print(total)
```

```test sample
3 3
1 2 3
--- expected
2
```

```test sample
3 2
1 1 1
--- expected
2
```

```test sample
1 3
3
--- expected
1
```

```test hidden
1 5
3
--- expected
0
```

```test hidden
2 0
0 0
--- expected
3
```

```test hidden
3 0
1 -1 0
--- expected
3
```

```test hidden
300 100
1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
--- expected
201
```

```hint
Walk the week once and keep the running total.
```

```hint
A stretch ending here adds up to the goal when an earlier running total equals this one minus the goal.
```

```hint
Keep a count of how many times each running total has appeared, and start it with a single zero.
```
