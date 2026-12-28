title: Peel a digit off a number
slug: peel-a-digit-off-a-number
kind: reading
position: 15
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Some problems ask you to work through the digits of a number without turning it into text. Two operators do it. The last digit of n is n % 10. The number with its last digit removed is n // 10.

```python
n = 4726
print(n % 10)
print(n // 10)
```

| n at the question | n > 0? | n % 10 | total after | n after |
|---|---|---|---|---|
| 4726 | yes | 6 | 6 | 472 |
| 472 | yes | 2 | 8 | 47 |
| 47 | yes | 7 | 15 | 4 |
| 4 | yes | 4 | 19 | 0 |
| 0 | no | nothing | 19 | loop ends |

Four passes, nineteen at the end, and the fifth question is the one that stops it. The number had four digits, so the loop runs four times.

A negative number is not a smaller number, it is a different case. -305 never passes n > 0, so the loop does not run and the total stays 0. Take the sign off first, then peel.

Trace that table on paper for 907 before the next lesson, and write the total at each pass. Then answer two things in the margin: how many passes it takes, and what the total would be for -907 if the sign is not taken off first. The second answer is zero, and writing it down is what makes the negative case stick.
