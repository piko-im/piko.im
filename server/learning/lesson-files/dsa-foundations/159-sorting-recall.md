title: Sorting recall
slug: sorting-recall
kind: quiz
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

Four questions on what the sorts in this chapter actually do. Everything you need is in this body, so answer from here rather than from memory of a library.

sorted(a) builds a new list and a.sort() rearranges a in place, then returns None. A comparison sort needs at least log base 2 of n factorial comparisons, which is 22 for ten items. Quicksort with the first element as the pivot turns sorted input into n levels of recursion, so its cost there is n squared. And reverse=True reverses the comparison on every field of the key, not only the field you named first.

```quiz
? What does b = a.sort() leave in b?
- A sorted copy of a
- The original list, unchanged
+ None
- The number of swaps performed
! sort() rearranges the list in place and returns None, so the failure appears later, wherever b is used.
? Quicksort with the first element as the pivot is given a list that is already sorted. What is its cost?
+ n squared, because every split peels off one element
- n log n, the same as on random input
- n, because no element moves
- n log n, but with a smaller constant than on random input
! Each level splits into a piece of size zero and a piece of size n minus one, so there are n levels instead of log n.
? A comparison sort needs at least how many comparisons to sort 10 items?
- 10, one per item
- 100, because each item is compared with every other
- 4, because log base 2 of 10 is about 3.3
+ 22, because log base 2 of 10 factorial is about 21.8
! The decision tree needs 10 factorial leaves, and a binary tree with that many leaves is at least 21.8 levels deep.
? You rank rows with sorted(rows, key=lambda r: (r[1], r[2]), reverse=True). The scores come out right. What else changed?
- Nothing, reverse affects only the field you named first
+ The tie on time is reversed as well
- The sort stopped being stable
- The key function ran in reverse order
! reverse=True reverses the comparison of every field in the key, so equal scores end up ordered by the latest time.
```
