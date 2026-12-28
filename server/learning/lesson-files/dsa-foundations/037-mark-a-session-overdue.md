title: Mark a session overdue
slug: mark-a-session-overdue
kind: code
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin marks a session overdue when two things are true: its due date has passed, and it is not done. One condition alone is not enough, and this is the lesson where you write both.

```python
minutes = 90
if minutes >= 60:
    print("long")
else:
    print("short")
```

It prints long. One condition, two exits, and the program takes exactly one of them.

Your program reads two integers, one on each of the first two lines: the days past the due date, and 1 or 0 for whether the session is done. Print overdue when the days past is greater than zero and done is 0. Print on track in every other case.

The mistake to avoid: joining the two conditions with or. A finished session that was due yesterday passes the first condition, or is happy with one, and the plan calls a finished session overdue.

```problem
slug: mark-a-session-overdue
title: Mark a session overdue
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin stores two facts about a session: how many days ago it was due, and whether it is done. The program reads two integers, one on each of the first two lines.

The first is the days past the due date, between 0 and 1000000. The second is 1 when the session is done and 0 when it is not.

Print overdue when the days past is greater than 0 and the second number is 0. Print on track in every other case.

Example

Input:

3

0

Output:

overdue
```

```solution python
days = int(input())
done = int(input())
if days > 0 and done == 0:
    print("overdue")
else:
    print("on track")
```

```test sample
3
0
--- expected
overdue
```

```test sample
0
0
--- expected
on track
```

```test sample
3
1
--- expected
on track
```

```test hidden
1
0
--- expected
overdue
```

```test hidden
1000000
0
--- expected
overdue
```

```test hidden
0
1
--- expected
on track
```

```test hidden
1000000
1
--- expected
on track
```

```test hidden
2
1
--- expected
on track
```

```hint
Two conditions joined by and are both true or the whole test is false.
```

```hint
The second number is 1 for done, so a finished session has done == 1 and fails the test.
```

```hint
Write the four combinations of the two inputs on paper before you run anything. One of them takes the else branch and is the one people forget.
```
