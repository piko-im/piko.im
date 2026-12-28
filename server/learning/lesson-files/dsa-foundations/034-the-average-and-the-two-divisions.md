title: The average, and the two divisions
slug: the-average-and-the-two-divisions
kind: code
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin shows two numbers at the top of a week: the average minutes per session as a decimal, and the same average in whole minutes. The program reads the total minutes and the number of sessions, one on each of the first two lines, and prints two lines.

```python
print(1000 / 3)
print(1000 // 3)
```

It prints 333.3333333333333 and 333. The operator decides the type of the answer, and you should know which one you asked for. One slash gives a float, even when the division comes out whole: 1000 / 4 prints 250.0, with the decimal point still attached. Two slashes give a whole number and drop the remainder: 1000 // 4 prints 250.

The mistake to avoid: using one slash for the whole-minute line. The judge compares text, so 250.0 and 250 are different answers, and that line fails on the decimal point alone.

```problem
slug: the-average-and-the-two-divisions
title: The average, and the two divisions
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin shows the average length of a session. The program reads the total minutes studied and the number of sessions, one on each of the first two lines. The total is between 0 and 1000000, and the number of sessions is between 1 and 1000000.

Print two lines. The first is the total divided by the number of sessions with one slash. The second is the same division with two slashes.

Example

Input:

1000

4

Output:

250.0
250
```

```solution python
total = int(input())
sessions = int(input())
print(total / sessions)
print(total // sessions)
```

```test sample
1000
4
--- expected
250.0
250
```

```test sample
90
4
--- expected
22.5
22
```

```test sample
7
2
--- expected
3.5
3
```

```test hidden
0
1
--- expected
0.0
0
```

```test hidden
100
3
--- expected
33.333333333333336
33
```

```test hidden
1000000
1000000
--- expected
1.0
1
```

```test hidden
5
2
--- expected
2.5
2
```

```test hidden
9
3
--- expected
3.0
3
```

```hint
One slash and two slashes are two different operators, and what separates them is the type of the answer.
```

```hint
Two slashes throw the remainder away rather than rounding it.
```

```hint
Print the two results on two lines, in the order the statement asks for them.
```
