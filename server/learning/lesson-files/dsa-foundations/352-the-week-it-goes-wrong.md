title: The week it goes wrong
slug: the-week-it-goes-wrong
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

A course that runs six months asks for one thing: your consistency, and nothing else. A fixed time turns a decision into a default. A named length turns the streak into the unit of progress, so a bad week is a broken streak and not a failed subject.

You will still fall behind. Decide now, while you are enthusiastic, what a missed week costs. Give yourself a budget: a fixed number of missed days for the whole course, and a rule that a missed day is spent from that budget rather than repaid by doubling up later.

```python
from datetime import date, timedelta

def finish_date(start, weeks, missed_days=0, study_days_per_week=5):
    study_days = weeks * study_days_per_week + missed_days
    calendar_days = study_days / study_days_per_week * 7
    return start + timedelta(days=round(calendar_days))

print(finish_date(date(2027, 1, 4), 28))
print(finish_date(date(2027, 1, 4), 28, missed_days=6))
print(finish_date(date(2027, 1, 4), 28, missed_days=30))
```

What it prints:

```text
2027-07-19
2027-07-27
2027-08-30
```

The students who finish are not the ones who never missed a week. They are the ones who came back on day nine, when coming back felt like admitting something. Nothing in a missed week is evidence about you. It is evidence about a schedule that met a real week.

Your turn. Why does one missed week of study days cost eight calendar days rather than five? Because the plan uses five study days a week, so six missed study days is six fifths of a study week.
