title: Count steps instead of timing
slug: count-steps-instead-of-timing
kind: reading
position: 17
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Two programs can do the same job and one can be a thousand times slower. A stopwatch tells you that on one machine on one day. Counting steps tells you it is true everywhere.

Margin finds a session by its due time in a list kept in order. The plain version looks at every session until it finds the one it wants. The other halves what is left on each pass. Both find the same session, and the only difference is how much of the list each one had to look at.

```python
items = list(range(8))
target = 7
steps = 0
for x in items:
    steps += 1
    if x == target:
        break
print(steps)   # 8
```

Searching for the last item, so the plain version does its worst, the count comes out like this.

| items | plain search | halving search |
|---|---|---|
| 100 | 100 | 7 |
| 1000 | 1000 | 10 |
| 10000 | 10000 | 14 |

Every tenfold increase in the input multiplies the left column by ten and adds about three to the right. That is the difference a stopwatch hides.

> At three items the plain search takes three steps and the halving search takes two, so the slower method is the right one for inputs nobody has.

Before the next lesson, run the count yourself on paper. Take eight items and a target that sits last, and count the comparisons the plain search makes. Then count what a search that halves the list makes on the same eight items, and write both numbers down. Do the same for sixteen items. The left number doubles and the right number grows by one, and that is the whole idea, in five minutes with a pencil.
