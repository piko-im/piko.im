title: Reading the trace
slug: reading-the-trace
kind: quiz
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: what-an-algorithm-is
unit_title: WHAT AN ALGORITHM IS
unit_position: 0
unit_level: beginner

Here is the trace we drew on paper two lessons ago, with one column added: where the best so far came from.

| element | best before | comparison | best after | position |
|---|---|---|---|---|
| 9 | 3 | 9 > 3 is true | 9 | 1 |
| 4 | 9 | 4 > 9 is false | 9 | 1 |
| 9 | 9 | 9 > 9 is false | 9 | 1 |
| 1 | 9 | 1 > 9 is false | 9 | 1 |

Four comparisons for five numbers, because the first number starts as the best and is never compared with anything.

The row worth reading twice is the second 9. The best is already 9, so 9 > 9 is false, nothing changes, and the position stays at the first 9. A version that returns the position returns 1, not 3. Write >= where > is now and the same loop returns 3, because a value equal to the best is no longer turned away. Both answers are defensible, as long as you decided before the test ran.

> Equality does not beat anything. That is the whole reason the first position survives.

```quiz
? On a list of five numbers, how many times does the loop compare a new number with the best so far?
- 5
- 1
- 3
+ 4
! The first number starts as the best and is never compared, so the four numbers after it are each compared once.
? The list is [3, 9, 4, 9, 1] and the loop updates on >. What position does it report for the largest value?
- 0
- 3
+ 1
- 4
! The second 9 does not beat the first, because 9 > 9 is false, so the position stays at the first one.
? Which single change makes the same loop report the last position where the largest value appears?
+ compare with >= instead of >
- start the best at 0 instead of the first element
- return the best value instead of the position
- start the loop at index 0 instead of index 1
! With >= a value equal to the best replaces it, so the position keeps moving to the later copy.
```
