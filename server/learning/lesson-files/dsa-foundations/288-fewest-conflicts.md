title: Fewest conflicts, the rule that is almost right
slug: fewest-conflicts
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

There is a third rule that sounds better than the first two: accept the request that clashes with the fewest others, remove everything it clashes with, and repeat. It sounds like it looks ahead, because it counts the damage. It is still measuring the item.

```python
meetings = [(0, 1.5), (0, 2), (0.5, 2), (1, 2), (1.5, 3), (2.5, 3.5), (3, 4.5), (4, 5), (4, 5.5), (4, 6), (4.5, 6)]

def overlaps(a, b):
    return not (a[1] <= b[0] or b[1] <= a[0])

def fewest_conflicts(intervals):
    remaining = list(intervals)
    chosen = []
    while remaining:
        best = min(remaining, key=lambda iv: sum(1 for other in remaining if other is not iv and overlaps(iv, other)))
        chosen.append(best)
        remaining = [iv for iv in remaining if not overlaps(iv, best)]
    return chosen

print(len(fewest_conflicts(meetings)))
```

```text
3
```

Four is possible and the rule finds three. The clash counts are 3, 4, 4, 4, 4, 2, 4, 4, 4, 4, 3, so the request from 2.5 to 3.5 is the only one with two clashes, and the rule takes it first. It then blocks (1.5, 3) and (3, 4.5), which do not clash with each other.

Four is also the ceiling: the first four requests all contain 1.25, the last four all contain 4.25, and the middle three clash in pairs, so one plus two plus one is the most anyone can hold. Take out (2.5, 3.5) and the rule matches the optimum.

Your turn. Run the fewest-conflicts rule by hand on five requests where one has a single clash and the rest have two. Write the order it takes them in and the count. Then remove the single-clash request and run it again.
