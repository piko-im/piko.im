title: The exchange argument
slug: the-exchange-argument
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Sorting by end time is correct, and the argument is short enough to say out loud.

Take any optimal schedule. Look at the meeting in it that ends earliest. If that meeting is not the one with the earliest end among all meetings, swap it for the one that is. The swap is safe because the earliest-ending meeting ends no later than the one it replaces, so it cannot block anything that came after it, and the count does not change. Repeat for the rest, and you have an optimal schedule that starts with the greedy choice. By induction, greedy is optimal.

That is an exchange argument, and it is the shape of every greedy proof. If you cannot state one for your rule, you have a guess that passes your tests.

Here is the swap checked rather than asserted.

```python
def valid(schedule):
    schedule = sorted(schedule)
    return all(schedule[i][0] >= schedule[i - 1][1] for i in range(1, len(schedule)))

optimal = [(1, 4), (5, 7), (8, 12), (12, 16)]
swapped = [(1, 4), (5, 7), (8, 11), (12, 16)]
print(valid(optimal), len(optimal))
print(valid(swapped), len(swapped))
```

```text
True 4
True 4
```

Both are valid and both hold four meetings, so the swap cost nothing: (8, 11) ends before (8, 12), so everything that fitted after (8, 12) still fits after (8, 11).

Your turn. Write the exchange argument for a greedy rule you have used, in five lines: the optimal schedule, the swap, why the swap is safe, the count, the induction. If a line will not come, that is the part of the rule you do not yet believe.
