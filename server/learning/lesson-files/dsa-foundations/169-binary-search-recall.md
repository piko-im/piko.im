title: Binary search recall
slug: binary-search-recall
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search
unit_title: BINARY SEARCH
unit_position: 13
unit_level: beginner

Four questions on the search from the last two lessons. Everything you need is in this body.

A half-open search keeps lo at 0 and hi at len(a), loops while lo is less than hi, and moves hi down to mid or lo up to mid plus one. The two conventions cannot be mixed: hi at len(a) belongs with lo < hi and hi = mid. lower_bound returns the first index whose value is not less than the target, and that index can be len(a) when the target is bigger than everything in the list. bisect_right minus bisect_left is the number of copies. Searching a range of answers instead of an array needs one property: a test that is monotone across the whole range.

```quiz
? A list holds 40 values in ascending order and you call lower_bound with a target bigger than every one of them. What comes back?
- minus one, because the value is absent
- 0, because the search restarts at the front
- len(a) minus one, the last real index
+ len(a), one past the last index
! The answer is the first index whose value is not less than the target, and with every value smaller, that position is one past the end.
? Which pair of choices belongs together in one search?
+ hi at len(a), while lo < hi, and hi = mid
- hi at len(a), while lo <= hi, and hi = mid minus one
- hi at len(a) minus one, while lo < hi, and hi = mid
- any of them, as long as the loop ends
! Mixing a half-open hi with an inclusive loop lets mid reach len(a), which is the IndexError the lesson shows.
? What does bisect_right(a, x) minus bisect_left(a, x) give you?
- The index of the first copy of x
+ The number of copies of x
- The position of the last copy of x
- The length of the list
! The two bounds sit either side of the run of equal values, so the distance between them counts the run.
? You are binary searching a range of possible answers rather than a list. What does the approach need?
- A sorted array somewhere in the program
- A hash function over the answers
+ A test that is monotone across the range
- A balanced tree over the answers
! If the test can pass for one value and fail for a larger one, the halving walks to a wrong answer and raises nothing.
```
