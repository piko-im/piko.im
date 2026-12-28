title: Which course actually fits
slug: which-course-actually-fits
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

You have twenty weeks until placement season and fifteen hours a week. Three courses are on the table: 120 hours of video, 195, and 24. Pick one before you read on. Most students take the longest, because coverage feels like safety.

The budget is 300 hours of work. The 120-hour course needs 420 and does not fit. The 24-hour course needs 84 and fits with room left over. Almost everyone predicts the opposite, because almost everyone prices the course and not the practice.

```python
def fits(course_hours, weeks, hours_per_week, problem_ratio=2.5):
    return course_hours * (1 + problem_ratio) <= weeks * hours_per_week

print(fits(120, 20, 15), fits(24, 20, 15))
```

What it prints:

```text
False True
```

So you decide to watch at double speed. That takes the video from 120 hours to 60 and leaves the 300 hours of problems exactly where they were, so the total is 360 against your 300. The video carries the idea and the problems carry the practice, and the speed setting removes the pause where you were meant to work the next line out yourself.

> Speeding up never rescues a course that does not fit. The problems are priced per hour of material, not per hour you spend watching.

Your turn. What do you do with the course that does not fit? Two answers are good: take the shorter course and add problems until you reach your hours, or take the longer one and cut it, in which case the skip list stops being optional.
