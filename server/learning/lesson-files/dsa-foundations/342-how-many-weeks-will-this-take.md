title: How many weeks will this take
slug: how-many-weeks-will-this-take
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

Margin's finish screen asks two numbers: how many hours of video the course has, and how many hours a week you can give it. It answers in weeks, because a date is easier to argue with than a feeling.

The program reads two integers on one line, the video hours and the hours per week, and prints the weeks the course takes at 3.5 hours of work for every hour of video, to one decimal place.

```text
input
120 15

output
28.0
```

The mistake to avoid is dividing the video hours by the weekly hours. That is the number a course page implies, and it is short by the practice: 120 hours of video at fifteen hours a week is eight weeks by that sum and twenty-eight by this one. Round nothing yourself. Print one decimal place and let the number be ugly.

```problem
slug: how-many-weeks-will-this-take
title: How many weeks will this take
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin's finish screen answers one question: at the hours you have, how many weeks will this course take?

Input. One line with two integers, the video hours of the course and the hours per week you can study, separated by one space.

Output. One line with the number of weeks, to one decimal place, computed as video hours times 3.5 divided by hours per week.

Limits. Video hours are from 1 to 500. Hours per week are from 1 to 80, so the division is always defined. Time limit 2 seconds, memory limit 256 megabytes.

Example.


input
120 15

output
28.0
```

```solution python
import sys

v, h = map(int, sys.stdin.read().split())
print(f"{v * 3.5 / h:.1f}")
```

```test sample
120 15
--- expected
28.0
```

```test sample
24 10
--- expected
8.4
```

```test hidden
1 1
--- expected
3.5
```

```test hidden
500 1
--- expected
1750.0
```

```test hidden
500 80
--- expected
21.9
```

```test hidden
316 12
--- expected
92.2
```

```test hidden
7 7
--- expected
3.5
```

```hint
- One hour of video is not one hour of course. What is the ratio, and where does it go in the expression?
```

```hint
- Multiply first, then divide. If you divide first you lose the practice.
```

```hint
- Two numbers in, one number out, with one decimal place.
```
