title: Add up the minutes of the week
slug: add-up-the-minutes-of-the-week
kind: code
position: 18
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin shows the total minutes studied in a week. The week holds N sessions, and the program reads N first, then N lines, each holding the minutes of one session. It prints one line, the total.

Here is a smaller version of the same shape, which adds up three fixed numbers.

```python
total = 0
for minutes in [45, 50, 25]:
    total = total + minutes
print(total)
```

It prints 120. The total starts at 0 before the loop, and each pass adds one session to it. You write the loop that reads one session per pass and keeps the running total, and the print goes after the loop, once.

The mistake to avoid: putting total = 0 inside the loop. Then every pass throws away what came before, and the program prints the last session's minutes instead of the week's. With the three sessions above, that version prints 25.

```problem
slug: add-up-the-minutes-of-the-week
title: Add up the minutes of the week
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin stores the minutes of every session in a week. The program reads one integer N, the number of sessions, where 0 <= N <= 12. Then it reads N lines, each holding the minutes of one session, between 0 and 1000000.

Print one line: the total minutes for the week. When N is 0, print 0.

Example

Input:

3
45
50
25

Output:

120
```

```solution python
n = int(input())
total = 0
for i in range(n):
    total += int(input())
print(total)
```

```test sample
3
45
50
25
--- expected
120
```

```test sample
1
30
--- expected
30
```

```test sample
0
--- expected
0
```

```test hidden
2
1000000
1000000
--- expected
2000000
```

```test hidden
4
0
0
5
5
--- expected
10
```

```test hidden
12
1000000
1000000
1000000
1000000
1000000
1000000
1000000
1000000
1000000
1000000
1000000
1000000
--- expected
12000000
```

```test hidden
2
7
0
--- expected
7
```

```test hidden
12
1000000
0
999999
1
500000
2
3
4
5
6
7
8
--- expected
2500035
```

```hint
The total has to exist before the first session is added to it, and it has to survive every pass.
```

```hint
Read one line inside the loop, so the number of reads matches the number of sessions.
```

```hint
Run it with N = 0 and with N = 1 before you submit. Those two are where a loop that always runs once shows itself.
```
