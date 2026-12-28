title: Two facts, three questions
slug: two-facts-three-questions
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

Two facts run this chapter, and the questions below check both of them.

The rule is a promise about whole subtrees. Everything in a node's left subtree is smaller than the node, and everything in its right subtree is larger, and that holds for every node, not only for the two children of the root. A tree can satisfy the parent-child version everywhere and still be wrong.

The cost is the height. Every operation walks one path down from the root, so the number of comparisons is the length of that path. Aryan and I measured both shapes on the same 2,000 values: random insertion gave a tree of height 28 and an average search of 14.3 comparisons, and insertion in ascending order gave a height of 2,000 and 998.7 comparisons.

A failed search is not a wasted one either. The last node the walk turned left at is the smallest key above your value, and the last node it turned right at is the largest key below it.

```quiz
? A tree holds 10 at the root, 5 as the left child of 10, and 12 as the right child of 5. Every parent is smaller than its right child and bigger than its left child. Is it a search tree?
+ No, because 12 sits in the left subtree of 10 and is bigger than 10
- Yes, because every parent and child pair is in the right order
- Yes, because 12 is bigger than 5 and 5 is the node directly above it
- Only if 12 is added again on the right side of 10
! The rule holds for every node against every descendant. 12 is in the left subtree of 10, so it has to be smaller than 10, and it is not. Comparing only a node with its own children cannot see this.
? A tree holds 7, 3, 11, 1, 5, 9, 13, 4, 6, 8, 12, 14. You search for 10 and it is not there. Which two keys does the failed walk leave behind as the nearest values either side?
- 8 and 12
- 7 and 11
+ 9 and 11
- 10 and 11
! Every left turn records a candidate for the smallest key above yours, and the walk turned left at 11. Every right turn records a candidate below, and it turned right at 9.
? Two trees hold the same 2,000 values. One was built by inserting them in random order, the other by inserting them in ascending order. What decides how many comparisons a search makes?
- The number of values in the tree
- The language the tree is written in
- Whether the search is written as a loop or as a recursion
+ The order the values arrived in
! Every operation walks one path, so the cost is the height, and the height follows insertion order. Random insertion gave a height of 28, and ascending insertion gave 2,000, on identical values.
```
