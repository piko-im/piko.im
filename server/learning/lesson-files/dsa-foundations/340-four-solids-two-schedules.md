title: Four solids, two schedules
slug: four-solids-two-schedules
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

Two groups of students learn the same four solids. One practises six of each kind in a row, the other gets the same twenty-four problems shuffled. Then both groups sit the same test.

Blocked wins that test, 89 per cent against 60. A week later it is 20 against 63, and the interleaved group has scored higher than it did at practice. Nothing happened in that week except time.

The pair of words for that difference is the most useful thing in this chapter. Performance is what you can do now, with the lecture still warm in your head. Habit strength is what you can still do next week, from a blank screen. Blocked practice raises the first and barely touches the second, which is why almost nobody chooses the second.

```python
import random

names = ["cyl"] * 6 + ["cone"] * 6 + ["sph"] * 6 + ["pyr"] * 6
mixed = names[:]
random.Random(7).shuffle(mixed)

def switches(s):
    return sum(1 for a, b in zip(s, s[1:]) if a != b)

print(switches(names), switches(mixed))
```

What it prints:

```text
3 18
```

Both lists hold the same twenty-four problems. The blocked one changes kind three times, the shuffled one eighteen times, and the only difference is what you had to do between one problem and the next.

> We ran the comparison again as a model of a learner, and it gave the same reversal with our own numbers: 74.6 against 68.7 at practice, then 14.2 against 32.8 a week later.

Your turn. Say which group does better at practice and which does better a week later, in one sentence, before you read on. Blocked at practice, interleaved a week later, and that reversal is the whole chapter.
