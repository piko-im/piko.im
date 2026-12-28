title: Two sessions that never synced
slug: two-sessions-that-never-synced
kind: code
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

Margin syncs the plan to the phone overnight, and a retry can write the same session id twice. Last night every id in the sync log appeared exactly twice except two, which the retry wrote once before it gave up. Those two are the sessions that never reached the phone.

The program reads how many ids there are, then the ids. It prints the two that appear once, smaller first.

```text
input
6
1 2 1 3 2 5

output
3 5
```

The first attempt is a dict of counts, which is correct and costs memory proportional to the log. The second is one xor over everything, which gives you the xor of the two answers and not either answer. The largest id in the tests is 1000000000, and one of them appears once.

```problem
slug: two-sessions-that-never-synced
title: Two sessions that never synced
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin syncs the plan to the phone, and a retry can write the same session id twice. In this log every id appears exactly twice except two ids, which appear once each. Print those two ids.

Input. The first line holds n, an even number from 2 to 20. The second line holds n integers separated by single spaces, each from 0 to 1000000000.

Output. One line with the two ids that appear once, smaller first, separated by one space.

Limits. n is at most 20, so at most 18 ids are paired and exactly two appear once. Time limit 2 seconds, memory limit 256 megabytes.

Example.


input
6
1 2 1 3 2 5

output
3 5
```

```solution python
import sys

data = sys.stdin.read().split()
n = int(data[0])
vals = [int(v) for v in data[1:1 + n]]
x = 0
for v in vals:
    x ^= v
low = x & -x
a = 0
b = 0
for v in vals:
    if v & low:
        a ^= v
    else:
        b ^= v
print(min(a, b), max(a, b))
```

```test sample
6
1 2 1 3 2 5
--- expected
3 5
```

```test sample
2
7 4
--- expected
4 7
```

```test sample
4
9 9 2 5
--- expected
2 5
```

```test hidden
2
0 1000000000
--- expected
0 1000000000
```

```test hidden
6
5 1 5 2 3 3
--- expected
1 2
```

```test hidden
8
4 4 6 6 8 10 10 12
--- expected
8 12
```

```test hidden
20
1 1 2 2 3 3 4 4 5 5 6 6 7 7 8 8 9 9 0 1000000000
--- expected
0 1000000000
```

```hint
- The xor of the whole log is not either answer. What is it, exactly, of the two you want?
```

```hint
- The two ids differ in at least one bit. That bit is set in their xor, and it is set in exactly one of them.
```

```hint
- Split the log into two lists by that bit. Each list holds one answer and a pile of pairs, which is a problem you have already solved.
```
