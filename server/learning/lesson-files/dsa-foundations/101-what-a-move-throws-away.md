title: What a move throws away
slug: what-a-move-throws-away
kind: quiz
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

On a sorted list, the converging walk discards values in bulk. When the sum of the two ends is too small, the left value cannot be in any answer, because every partner still available is no larger than the right end that just failed. When the sum is too large, the right value is out for the same reason.
Each move retires exactly one value, and a retired value never comes back. On n items the walk therefore takes at most n minus one moves before the two indices meet, whatever the target is and whether or not an answer exists.
> Discarding in bulk is the saving, and sortedness is what makes the discard safe.
Answer both questions from the body above.

```quiz
? A sorted list holds 9 items and the target has no answer. What is the largest number of moves the converging walk can make before the two indices meet?
- 9
+ 8
- 81
- 4
! Each move retires one value, and the walk stops when one value is left, so n minus one is the most it can do.
? The two end values sum to more than the target. Which value does the walk discard?
- the left end
- both ends
- neither, the loop starts again
+ the right end
! Every remaining partner for the right value is no larger than the left end that just failed, so the right value cannot reach the target with any of them.
```
