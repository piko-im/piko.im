title: What you skip, and what you may not
slug: what-you-skip-and-what-you-may-not
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

Three reasons to skip something: you can already do it, the problem is a repeat of one you can solve, and the rest of the lecture is the teacher thinking aloud once the idea has landed. Make the list a number instead of a mood.

```python
plan = {"arrays": 12, "linked lists": 8, "graphs": 20, "dp": 18}
skipped = {"arrays"}
print(sum(h for t, h in plan.items() if t not in skipped), "of", sum(plan.values()))
```

What it prints:

```text
46 of 58
```

Skipping arrays saves twelve hours, which at six hours a week is two weeks you did not have. That is what a skip is for: it buys time for the topic you are avoiding, and you spend it there. Skip arrays if you can already write a two-pointer loop from memory, and put the twelve hours into graphs.

You will be tempted to skip graphs instead and come back after dynamic programming. You will not come back. Graphs are where a large share of interviews live, and the fear grows every week you leave it alone. Three things you are not allowed to skip: the first two problems of a concept, the retry, and the topic you are afraid of.

> A skip that does not move hours into something else is not a plan, it is an afternoon off.

Your turn. Your plan is 58 hours and you have fifteen hours a week. How much calendar time does skipping arrays save if you do not spend the saved hours? About six days, which is why the second half of the skip has to be written down.
