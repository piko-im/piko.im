title: When a prefix stops working
slug: when-a-prefix-stops-working
kind: quiz
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

A prefix array has three limits worth naming, because each one is a different answer rather than a bug.
The first is change. Every stored prefix after an edit is stale, and rebuilding costs a pass per edit, which is worse than the scan it replaced. If the week changes between questions, this structure does not fit the problem and the honest answer is to say so.
The second is sign, in the other direction from the last chapter. A sliding window fails on negative numbers, and a prefix sum does not care, because subtraction does not care about order.
The third is the sentinel. Without the zero at the front, every stretch that starts on the first day disappears from the count, and the answer still looks like a number.
> A difference array is the same subtraction read backwards: two point writes per range, then one pass.
Answer both questions from the body above.

```quiz
? A day in the middle of the week changes after the prefix array was built. What is true of every question asked next?
- only questions that start after the change are wrong
+ every stored prefix after the change is stale, so the answers are wrong until it is rebuilt
- the array repairs itself on the next read
- only the last slot is stale
! Each slot holds a total of everything before it, so an edit invalidates every total from that day onward.
? A range update adds five minutes to every day from 3 to 9. What does a difference array write?
+ five at day 3 and minus five at day 10
- five at every day from 3 to 9
- five at day 9 and minus five at day 3
- nothing until the read
! The write marks where the range starts and where it stops, and the running total at the end turns the marks back into the week.
```
