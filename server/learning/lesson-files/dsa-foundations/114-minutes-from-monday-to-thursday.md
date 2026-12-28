title: Minutes from Monday to Thursday
slug: minutes-from-monday-to-thursday
kind: code
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

Margin keeps the week as minutes per day and answers a stream of questions about stretches of it, because the reader keeps asking how long they studied from one day to another.
This program reads a count n and a number of questions q on the first line, then n daily minute totals on the second line, then q lines each holding two indices l and r counted from zero. Print one total per line, in the order the questions arrive.
For the week 3 1 4 1 5, the question 1 3 asks for the days 1, 4 and 1, and the answer is 6.
```python
# input:  5 3
#         3 1 4 1 5
#         1 3
# output: 6
```
The mistake to avoid is adding up the slice for every question, which repeats work the week has already done, and the second mistake is building the prefix array without the leading zero, which makes every range lose its first day and still look plausible.

```problem
slug: minutes-from-monday-to-thursday
title: Minutes from Monday to Thursday
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin records how many minutes were studied each day. A question asks for the total minutes between two days, both ends included. Input: the first line holds n and q, with 1 <= n <= 300 and 1 <= q <= 5. The second line holds n whole numbers between 0 and 1000, separated by spaces. The next q lines each hold two indices l and r with 0 <= l <= r < n. Output: q lines, each holding the total of the days from l to r inclusive. Example: Input: 5 3 3 1 4 1 5 1 3 Output: 6
```

```solution python
import sys
first = sys.stdin.readline().split()
n, q = int(first[0]), int(first[1])
a = [int(x) for x in sys.stdin.readline().split()]
p = [0]
for x in a:
    p.append(p[-1] + x)
out = []
for _ in range(q):
    l, r = [int(x) for x in sys.stdin.readline().split()]
    out.append(str(p[r + 1] - p[l]))
print("\n".join(out))
```

```test sample
5 3
3 1 4 1 5
1 3
0 4
2 2
--- expected
6
14
4
```

```test sample
1 1
7
0 0
--- expected
7
```

```test sample
4 2
2 2 2 2
0 3
1 2
--- expected
8
4
```

```test hidden
2 1
1000 0
0 1
--- expected
1000
```

```test hidden
300 1
1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
0 299
--- expected
300
```

```test hidden
3 2
5 5 5
0 1
1 1
--- expected
10
5
```

```test hidden
2 1
0 1000
0 1
--- expected
1000
```

```hint
Build one array of running totals before answering anything.
```

```hint
A range from l to r is the total before r plus one, minus the total before l.
```

```hint
Start the running totals with a zero so the first day is not a special case.
```
