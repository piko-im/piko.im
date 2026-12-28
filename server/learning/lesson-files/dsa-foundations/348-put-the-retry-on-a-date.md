title: Put the retry on a date
slug: put-the-retry-on-a-date
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

Revise from your own notes, not from the video. One page per problem that beat you, in your own words, naming the idea you did not have. Then a retry, cold, from a blank screen, at a date you chose in advance instead of a date you felt like.

```python
from datetime import date, timedelta

def retry_dates(solved_on, gaps=(2, 7, 30)):
    return [solved_on + timedelta(days=gap) for gap in gaps]

print(retry_dates(date(2026, 12, 25)))
```

What it prints:

```text
[datetime.date(2026, 12, 27), datetime.date(2027, 1, 1), datetime.date(2027, 1, 24)]
```

Here is the version you will write first, and it runs, which is the problem. It takes no date, so the schedule starts from the moment you call it and the same problem gets a different set of dates every time you remember it. The retry drifts forward and never arrives. Pass the day you solved it.

Count what the good version costs. Thirty problems with three gaps each is ninety retries, on top of the problem you solve that day. The load is not constant: nothing for two days, then one a day, then two, then three from day thirty-one.

Your turn. Ten problems, gaps of 2, 7 and 30 days, one solved a day. How many retries are due on day 31? Three: the problem from day 29, the one from day 24 and the one from day 1.
