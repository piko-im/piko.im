title: How many ways up the stairs
slug: how-many-ways-up-the-stairs
kind: code
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Margin has a free run of n hours before the day ends, and every session you can add is one hour or two hours long. How many different orders of sessions fill the run exactly?

Read one line holding n, the number of hours, between 0 and 25. Print the number of orders.

For this input:

```text
4
```

print 5, because the orders are 1-1-1-1, 1-1-2, 1-2-1, 2-1-1 and 2-2.

The last session in any order is either one hour or two, so the answer for n is the answer for n minus 1 plus the answer for n minus 2. Write that recursion. Zero hours has one order, which is to add nothing.

The mistake to avoid is defining zero hours as no orders at all. That makes every answer above it one too few.

```problem
slug: how-many-ways-up-the-stairs
title: How many ways up the stairs
difficulty: medium
topic: dp
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is one line holding n, the number of hours to fill, between 0 and 25. Each session is either 1 hour or 2 hours long, and the order of the sessions counts. Print how many different orders fill exactly n hours.
```

```solution python
import sys

def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

n = int(sys.stdin.readline())
print(ways(n))
```

```test sample
4
--- expected
5
```

```test sample
0
--- expected
1
```

```test sample
1
--- expected
1
```

```test hidden
2
--- expected
2
```

```test hidden
5
--- expected
8
```

```test hidden
10
--- expected
89
```

```test hidden
3
--- expected
3
```

```test hidden
25
--- expected
121393
```

```hint
What can the last session of an order be, and what is left to fill when it is one of those?
```

```hint
The answer for n is built from the answer for n minus 1 and the answer for n minus 2.
```

```hint
Zero hours has exactly one order, and it is the empty one.
```
