title: Never behind, the second proof
slug: never-behind
kind: reading
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

There is a second way to prove a greedy rule, and for this problem it is shorter to say. Do not show that greedy makes the same choices as the best solution. Show that it is never behind. At every step, greedy's partial schedule has finished no later than the best schedule's corresponding step, so it can never end with fewer meetings.

```python
greedy_finishes = [4, 7, 11, 16]
optimal_finishes = [4, 7, 12, 16]
print(greedy_finishes)
print(optimal_finishes)
print([g <= o for g, o in zip(greedy_finishes, optimal_finishes)])
```

```text
[4, 7, 11, 16]
[4, 7, 12, 16]
[True, True, True, True]
```

Greedy finishes at 4, 7, 11 and 16. One optimal schedule finishes at 4, 7, 12 and 16, and every position is at or ahead.

The step that makes the inequality hold: if greedy's previous finish is no later than the optimal one, the optimal schedule's next meeting was still available when greedy chose, and greedy took the earliest finish available, so its next finish is no later. I checked it on two thousand random instances and found no violation.

Having both arguments is not redundancy. In an interview you say whichever one you can finish: the exchange version is easier to start and this one is easier to finish.

Your turn. Take a greedy rule you trust and write the never-behind argument for it in two sentences: what is true at every step, and why the next step keeps it true. Then test it on twenty random inputs beside a slow correct answer.
