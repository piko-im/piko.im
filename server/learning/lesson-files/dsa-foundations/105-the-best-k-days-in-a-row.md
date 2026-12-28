title: The best k days in a row
slug: the-best-k-days-in-a-row
kind: code
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

Margin shows the reader the best stretch of their week: the k consecutive days with the most minutes studied, so the weekly summary can say which run carried it.
This program reads a count n and a window size k on the first line, then n daily minute totals on the second line. Print the largest total of any k consecutive days, or none when k is larger than n.
Six days of 2 1 5 1 3 2 with k of 3 give 9, from the days 5 1 3.
```python
# input:  6 3
#         2 1 5 1 3 2
# output: 9
```
The mistake to avoid is adding up every window from scratch, which is correct and slow, and the second mistake is forgetting the case where k is larger than n, where there is no window at all and the answer is none rather than the total of everything.

```problem
slug: the-best-k-days-in-a-row
title: The best k days in a row
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin records how many minutes were studied each day of the week. The weekly summary needs the best run of k consecutive days. Input: the first line holds n and k, both integers, with 1 <= n <= 300 and 1 <= k <= 300. The second line holds n whole numbers, each between 0 and 1000, separated by spaces. Output: one integer, the largest total of any k consecutive days. If k is larger than n, print none. Example: Input: 6 3 2 1 5 1 3 2 Output: 9
```

```solution python
import sys
first = sys.stdin.readline().split()
n, k = int(first[0]), int(first[1])
a = [int(x) for x in sys.stdin.readline().split()]
if k > n:
    print("none")
else:
    w = sum(a[:k])
    best = w
    for i in range(k, n):
        w += a[i] - a[i - k]
        if w > best:
            best = w
    print(best)
```

```test sample
6 3
2 1 5 1 3 2
--- expected
9
```

```test sample
6 7
2 1 5 1 3 2
--- expected
none
```

```test sample
3 1
5 9 2
--- expected
9
```

```test hidden
1 2
5
--- expected
none
```

```test hidden
3 1
0 0 0
--- expected
0
```

```test hidden
5 5
1 2 3 4 5
--- expected
15
```

```test hidden
300 300
1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000
--- expected
300000
```

```hint
Add up the first k days once, then slide.
```

```hint
Each slide adds the day entering at index i and subtracts the day leaving at index i minus k.
```

```hint
Check k against n before you start, because a window longer than the week has no total.
```
