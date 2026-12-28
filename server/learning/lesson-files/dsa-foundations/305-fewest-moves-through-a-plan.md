title: The fewest moves through a catch-up plan
slug: fewest-moves-through-a-plan
kind: code
position: 23
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

A catch-up plan is a list of days, and from each day you can move forward by the number written on it, no more and no fewer. The last day is always reachable, and the question is the fewest moves that get there.

The plan reads a count, then that many numbers. It prints the fewest moves that reach the last day, and a plan of one day needs none.

A worked example. Days 2, 3, 1, 1 and 0. From day 0 you reach day 2, then day 3, then the last day, so it prints 2.

The mistake to avoid is taking the biggest jump each time. The jump that lands furthest can land past a day you needed, so keep the furthest day reachable within the moves you have spent, and only spend a move when you run out of days inside that reach.

Your turn. Take 1, 1, 1, 1 and 0 and say how many moves the greedy needs before you run it.

```problem
slug: fewest-moves-through-a-plan
title: The fewest moves through a catch-up plan
difficulty: easy
topic: greedy
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of days in the plan, with 0 <= n <= 60. The second line holds n integers separated by single spaces, each between 0 and 1000000, where the i-th value is how many days forward you can move from day i. Day 0 is the first day and day n minus 1 is the last, and the last day is always reachable.

Print the fewest moves that reach the last day. A plan with one day needs no moves.
```

```solution python
import sys
d=sys.stdin.read().split()
n=int(d[0]); a=[int(x) for x in d[1:1+n]]
if n<=1: print(0)
else:
    jumps=0; cur_end=0; far=0
    for i in range(n-1):
        far=max(far,i+a[i])
        if i==cur_end:
            jumps+=1; cur_end=far
            if cur_end>=n-1: break
    print(jumps if cur_end>=n-1 else -1)
```

```test sample
5
2 3 1 1 0
--- expected
2
```

```test sample
1
0
--- expected
0
```

```test sample
2
1 0
--- expected
1
```

```test hidden
6
2 3 1 1 4 0
--- expected
3
```

```test hidden
3
1 1 0
--- expected
2
```

```test hidden
2
1 1
--- expected
1
```

```test hidden
4
3 1 1 0
--- expected
1
```

```test hidden
5
1 1 1 1 0
--- expected
4
```

```test hidden
60
1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0
--- expected
59
```

```hint
What is the furthest day you can reach with one move, and with two?
```

```hint
Keep the furthest day reachable inside the moves you have spent, and the furthest day reachable with one more.
```

```hint
Walk the days once. When you reach the end of the current reach, spend a move and set the reach to the furthest day you saw.
```
