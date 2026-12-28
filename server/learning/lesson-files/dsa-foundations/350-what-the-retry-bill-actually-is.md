title: What the retry bill actually is
slug: what-the-retry-bill-actually-is
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

Ninety retries for thirty problems is a total, and a total is not a bill. Price one problem with its retries paid, because that is the number the plan needs and the course never gives you.

```python
HOURS_PER_PROBLEM = 0.5
RETRY_MINUTES = 8
RETRIES = 3

retry_h = RETRIES * RETRY_MINUTES / 60
per_problem = HOURS_PER_PROBLEM + retry_h

print(round(per_problem, 2))
print(int(10 / HOURS_PER_PROBLEM))
print(round(10 / per_problem, 1))
```

What it prints:

```text
0.9
20
11.1
```

One problem costs fifty minutes once the retries are paid, so a ten hour column holds eleven problems and not twenty. If your week cannot pay four fifths of the solving bill a second time in retries, you cannot solve twenty problems a week. You can solve eleven and do them properly.

That is not a compromise, it is the plan. Every problem you solve buys three future obligations, and a plan that counts the solving and not the obligations is the plan that dies in week six.

> The bill arrives in clumps. Two days in February carry three retries at once, and those are the days you quietly skip one.

Your turn. A ten hour column, retries paid. How many problems fit, and what does the twelfth cost you? Eleven fit, and the twelfth takes you past the column by ten minutes.
