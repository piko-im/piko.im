title: A week, traced
slug: a-week-traced
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

A plan that says fifteen hours a week is not a plan until you can see the week. Here is week one, day by day, with the running total.

```python
week = [("mon", 1.0, 2.0), ("tue", 1.0, 2.5), ("wed", 0.5, 2.0),
        ("thu", 1.0, 2.0), ("fri", 0.5, 1.5)]
total = 0.0
for day, video, problems in week:
    total += video + problems
    print(day, round(total, 1))
print(round(total, 1))
```

What it prints:

```text
mon 3.0
tue 6.5
wed 9.0
thu 12.0
fri 14.0
14.0
```

Before you read that last number, predict it. Most people say fifteen, because that is what the plan said. The week lands at fourteen, and the spare hour is not slack to spend. It is the buffer for the day that goes wrong, and one day always does.

It is Thursday, day four, and you are at two hours instead of twelve. What do you cut? The answer you will give yourself is that you will skip the problems and catch up on the lectures, because lectures feel like progress. That is the decision that ends this plan. Cut the tangent inside the lecture instead. The aside about the teacher's first job is not what you are behind on.

> The hole on Thursday is ten hours, which is twenty problems and sixty retries. Paying it back at an hour a day costs a fortnight, and the fortnight is cheaper.

Your turn. The week lands at fourteen against a plan of fifteen. Where did the missing hour go? It was never in the plan: the days add to fourteen, and the hour is the buffer.
