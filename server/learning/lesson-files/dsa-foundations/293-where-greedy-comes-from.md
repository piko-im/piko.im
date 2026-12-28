title: Where greedy comes from
slug: where-greedy-comes-from
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Write the honest answer first. Either you hold the meeting that ends first, or you do not. If you hold it, you get one meeting plus the best answer on the meetings that start at or after its end. If you do not, you get the best answer on all the others. That is a correct recursive solution, and it is exponential, because it tries both branches at every step.

```python
calls = 0

def best_rec(intervals):
    global calls
    calls += 1
    if not intervals:
        return 0
    intervals = sorted(intervals, key=lambda x: x[1])
    start, end = intervals[0]
    rest = intervals[1:]
    take = 1 + best_rec([iv for iv in rest if iv[0] >= end])
    skip = best_rec(rest)
    return max(take, skip)

meetings = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]
print(best_rec(meetings), calls)
```

```text
4 117
```

Four, the same answer greedy gives, in 117 calls against the eleven checks greedy makes.

Now the step that turns the recursion into greedy. Taking the meeting that ends first leaves every meeting that starts after it, a superset of what skipping leaves you. So the skip branch can be deleted, the recursion collapses to one choice per step, and what is left is the meeting room algorithm.

I checked that rather than trusting it: two thousand random instances, and the take branch was never worse. That is evidence, not proof. The proof is the exchange argument.

Your turn. Write the take-or-skip recursion for a problem you know and count its calls on a small input. Then say which branch you could delete, and why.
