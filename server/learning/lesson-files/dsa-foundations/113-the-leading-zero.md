title: The leading zero
slug: the-leading-zero
kind: quiz
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

A prefix array has one more slot than the input. Position zero holds a zero, position i holds the total of the first i days, and the total from day l to day r is p at r plus one minus p at l.
For the week 3 1 4 1 5 the prefix array is 0 3 4 8 9 14. The whole week is 14, which is the last slot minus the first.
Drop the leading zero and the array is 3 4 8 9 14, and now the sum from index 1 to 3 comes out as 9 minus 4, which is 5, when the answer is 6. Every range loses its first day, and the numbers stay plausible, which is why this one survives a read-through.
> Without the zero, the first day is missing from both prefixes and never comes back.
Answer both questions from the body above.

```quiz
? What is the prefix array for the three days 5, -2, 3?
+ 0, 5, 3, 6
- 5, 3, 6
- 0, 5, 7, 6
- 5, 7, 10
! Each slot is the total of everything before it, starting with a zero, so the totals run 0, then 5, then 3, then 6.
? With the leading zero dropped from the week 3 1 4 1 5, what does the sum from index 1 to index 3 come out as?
- 6
+ 5
- 9
- 14
! Without the zero the element at the left edge is missing from both prefixes, so the subtraction returns 9 minus 4 and leaves out the 1 at index 1.
```
