title: When is this session due again
slug: when-is-this-session-due-again
kind: code
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

When you mark a session done in Margin, it puts three retries on the calendar: two days later, a week later, and thirty days later. This is the function behind that, and it is the difference between a plan that remembers for you and one you have to remember.

The program reads one date, the day you solved the problem, and prints the three retry dates on one line, separated by single spaces.

```text
input
2026-12-25

output
2026-12-27 2027-01-01 2027-01-24
```

The mistake to avoid is starting the count from today instead of from the date you are given. That version runs, and it moves the third retry forward every time you call it, so the retry never arrives. Add the days to the date in the input, and let the date library carry the month and year boundaries.

```problem
slug: when-is-this-session-due-again
title: When is this session due again
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin schedules three retries for every problem you solve: two days later, a week later, and thirty days later. Given the day you solved it, print the three due dates.

Input. One date in the form YYYY-MM-DD on a single line, from 2020-01-01 to 2030-12-31.

Output. One line with the three due dates in the form YYYY-MM-DD, in order, separated by single spaces.

Limits. The date is between 2020-01-01 and 2030-12-31. The three gaps are two days, seven days and thirty days. Time limit 2 seconds, memory limit 256 megabytes.

Example.


input
2026-12-25

output
2026-12-27 2027-01-01 2027-01-24
```

```solution python
import sys
from datetime import date, timedelta

d = date.fromisoformat(sys.stdin.read().strip())
print(*[d + timedelta(days=g) for g in (2, 7, 30)])
```

```test sample
2026-12-25
--- expected
2026-12-27 2027-01-01 2027-01-24
```

```test sample
2026-12-31
--- expected
2027-01-02 2027-01-07 2027-01-30
```

```test hidden
2027-01-04
--- expected
2027-01-06 2027-01-11 2027-02-03
```

```test hidden
2024-02-28
--- expected
2024-03-01 2024-03-06 2024-03-29
```

```test hidden
2026-11-30
--- expected
2026-12-02 2026-12-07 2026-12-30
```

```test hidden
2027-06-15
--- expected
2027-06-17 2027-06-22 2027-07-15
```

```test hidden
2030-12-31
--- expected
2031-01-02 2031-01-07 2031-01-30
```

```test hidden
2020-01-01
--- expected
2020-01-03 2020-01-08 2020-01-31
```

```hint
- Three dates, one input date, three fixed gaps.
```

```hint
- Do not add days by hand. Thirty days after 2024-02-28 is 2024-03-29, and the date library knows that.
```

```hint
- Read the date once, then add each gap to it. Never to today, and never to the previous answer.
```
