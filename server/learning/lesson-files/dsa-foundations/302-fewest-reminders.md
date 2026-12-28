title: The fewest reminders that touch every session
slug: fewest-reminders
kind: code
position: 20
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

I'm Aryan, and these five problems are mine.

Margin can send one reminder at a minute of the week, and a reminder reaches every session whose window contains that minute. The week view needs the fewest reminders that touch all the sessions, so nobody gets nagged twice for the same block of work.

The plan reads a count, then that many lines of two minutes, a start and an end. It prints the fewest reminders that reach every session.

A worked example. Four sessions, 10 to 16, 2 to 8, 1 to 6 and 7 to 12. A reminder at 6 reaches the second and third, one at 12 reaches the first and fourth, so it prints 2.

The mistake to avoid is sorting by start. The session that starts earliest can run long and cover the ones after it, so sort by end and place each reminder at the end of the first session you cannot already reach.

Your turn. Run the greedy on 3, 0 to 10 and 0 to 2 and 1 to 3, and say out loud why the earliest-ending session decides the first pin.

```problem
slug: fewest-reminders
title: The fewest reminders that touch every session
difficulty: easy
topic: greedy
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, with 0 <= n <= 30. Each of the next n lines holds two integers, the start and the end minute of a session, with 0 <= start <= end <= 1000000. A session that starts at the same minute another ends is not overlapped by it.

Print the fewest reminders, where a reminder is a single minute, such that every session's window contains at least one reminder.
```

```solution python
import sys
d=sys.stdin.read().split()
n=int(d[0]); iv=[]
p=1
for i in range(n):
    s=int(d[p]); e=int(d[p+1]); p+=2; iv.append((e,s))
iv.sort()
cnt=0; last=None
for e,s in iv:
    if last is None or s>last:
        cnt+=1; last=e
print(cnt)
```

```test sample
4
10 16
2 8
1 6
7 12
--- expected
2
```

```test sample
1
5 5
--- expected
1
```

```test sample
0
--- expected
0
```

```test hidden
3
0 0
0 0
0 0
--- expected
1
```

```test hidden
2
0 1000000
1000000 1000000
--- expected
1
```

```test hidden
5
0 1
1 2
2 3
3 4
4 5
--- expected
3
```

```test hidden
3
0 10
1 2
3 4
--- expected
2
```

```test hidden
2
5 6
0 10
--- expected
1
```

```test hidden
30
0 500
1000 1500
2000 2500
3000 3500
4000 4500
5000 5500
6000 6500
7000 7500
8000 8500
9000 9500
10000 10500
11000 11500
12000 12500
13000 13500
14000 14500
15000 15500
16000 16500
17000 17500
18000 18500
19000 19500
20000 20500
21000 21500
22000 22500
23000 23500
24000 24500
25000 25500
26000 26500
27000 27500
28000 28500
29000 29500
--- expected
30
```

```hint
Which session must a reminder be placed on, if it is placed on any session at all?
```

```hint
Sort the sessions by the minute they end. The first one you cannot already reach has to get a reminder at its end.
```

```hint
Walk the sorted list. When a session starts after the last reminder you placed, place a new one at that session's end.
```
