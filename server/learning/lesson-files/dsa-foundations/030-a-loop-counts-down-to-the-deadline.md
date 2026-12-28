title: A loop counts down to the deadline
slug: a-loop-counts-down-to-the-deadline
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin counts down the days left before a deadline. Five days out, the week view shows 5, then 4, then 3, then 2, then 1, one line each. The approach: start at 5, print it, subtract one, keep going until the number passes 1. That last part is the loop, and it is the first time the flow has an arrow pointing back up.

```python
num = 5
while num >= 1:
    print(num)
    num = num - 1
```

| num at the question | num >= 1? | printed | num after |
|---|---|---|---|
| 5 | yes | 5 | 4 |
| 4 | yes | 4 | 3 |
| 3 | yes | 3 | 2 |
| 2 | yes | 2 | 1 |
| 1 | yes | 1 | 0 |
| 0 | no | nothing | loop ends |

Three things set a loop up: where the counter starts, the question it asks, and how the counter moves. Change those three and the same loop counts up. The next lesson asks you to do that with a week of sessions.

Before the next lesson, draw the table again with two changes: start at 3 instead of 5, and ask num >= 1. Six rows, one per question, and the last row is the one where the question says no. Then change the question to num > 1 and draw it a third time. Two of those three tables print the same number of lines and one does not, and finding out which is the whole exercise.
