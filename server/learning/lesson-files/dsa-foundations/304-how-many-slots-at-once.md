title: How many slots the week needs at once
slug: how-many-slots-at-once
kind: code
position: 22
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Some sessions can run at the same time and some cannot, and the week view needs to know how many slots to reserve at the busiest minute of the day.

The plan reads a count, then that many lines of a start and an end minute. It prints the largest number of sessions running at the same minute. Sessions that only touch, one ending exactly when another starts, do not overlap.

A worked example. Three sessions, 1 to 4, 2 to 5 and 3 to 6. At minute 3 all three are running, so it prints 3.

The mistake to avoid is counting sessions that merely overlap in time without sharing a minute. Sort the events by minute, and where a start and an end land on the same minute, take the end first, because a session that finishes as another begins is not running beside it.

Your turn. Add a fourth session, 0 to 1000000, to the three above and say the answer before you run it.

```problem
slug: how-many-slots-at-once
title: How many slots the week needs at once
difficulty: easy
topic: greedy
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, with 0 <= n <= 30. Each of the next n lines holds two integers, the start and the end minute of a session, with 0 <= start < end <= 1000000. Sessions that only touch, one ending at the minute another starts, do not overlap.

Print the largest number of sessions that are running at the same minute.
```

```solution python
import sys
d=sys.stdin.read().split()
n=int(d[0]); ev=[]
p=1
for i in range(n):
    s=int(d[p]); e=int(d[p+1]); p+=2
    ev.append((s,1)); ev.append((e,-1))
ev.sort(key=lambda x:(x[0],x[1]))
cur=best=0
for _,delta in ev:
    cur+=delta
    best=max(best,cur)
print(best)
```

```test sample
3
1 4
2 5
3 6
--- expected
3
```

```test sample
2
0 1
1 2
--- expected
1
```

```test sample
0
--- expected
0
```

```test hidden
4
0 1000000
0 1
1 2
2 3
--- expected
2
```

```test hidden
3
0 10
10 20
20 30
--- expected
1
```

```test hidden
2
0 5
5 10
--- expected
1
```

```test hidden
5
1 2
1 2
1 2
1 2
1 2
--- expected
5
```

```test hidden
2
0 1000000
500000 1000000
--- expected
2
```

```test hidden
30
0 1000
1 1001
2 1002
3 1003
4 1004
5 1005
6 1006
7 1007
8 1008
9 1009
10 1010
11 1011
12 1012
13 1013
14 1014
15 1015
16 1016
17 1017
18 1018
19 1019
20 1020
21 1021
22 1022
23 1023
24 1024
25 1025
26 1026
27 1027
28 1028
29 1029
--- expected
30
```

```hint
Which single minute is the busiest, and how would you find it without checking every minute?
```

```hint
Turn each session into a start event and an end event, and sort them by minute.
```

```hint
Where a start and an end share a minute, take the end first, then keep a running count and remember its largest value.
```
