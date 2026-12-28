title: Print the session numbers of the week
slug: print-the-session-numbers-of-the-week
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin numbers the sessions of a week, and the week view prints them in order, one per line, from 1 up to the number of sessions.

The worked example prints only the even-numbered sessions, which is the same loop with a different start and a different step.

```python
n = 8
num = 2
while num <= n:
    print(num)
    num += 2
```

It prints 2, 4, 6, 8. Two lines decide the whole output: where num starts, and how it moves. Your version starts at 1 and moves by one, so the same four lines print 1, 2, 3 and carry on to N.

The mistake to avoid: writing num < n instead of num <= n. With five sessions the strict version prints 1, 2, 3, 4 and stops one short, and the list still looks finished. Count the lines before you submit. Check N = 1 too: one line, the number 1, and the loop asks its question twice.

```problem
slug: print-the-session-numbers-of-the-week
title: Print the session numbers of the week
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin numbers the sessions of a week from 1. The program reads one integer N, the number of sessions in the week, where 0 <= N <= 12.

Print the numbers 1 to N, one per line. When N is 0, print nothing at all.

Example

Input:

5

Output:

1
2
3
4
5
```

```solution python
n = int(input())
num = 1
while num <= n:
    print(num)
    num += 1
```

```test sample
5
--- expected
1
2
3
4
5
```

```test sample
1
--- expected
1
```

```test sample
0
--- expected

```

```test hidden
2
--- expected
1
2
```

```test hidden
3
--- expected
1
2
3
```

```test hidden
12
--- expected
1
2
3
4
5
6
7
8
9
10
11
12
```

```test hidden
7
--- expected
1
2
3
4
5
6
7
```

```test hidden
0
--- expected

```

```hint
The counter starts at 1, and the question compares it with N.
```

```hint
Ask the question before the body runs, not after, so the loop can skip its body when N is 0.
```

```hint
Increase the counter by one at the end of every pass, and check the last pass by hand with N = 2.
```
