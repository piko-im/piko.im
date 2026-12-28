title: Three questions about groups
slug: three-questions-about-groups
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Three facts first. A node that is its own parent is the root of a group, and two nodes belong together when find returns the same root for both. Union by size is what bounds the height of every tree on every input, and path halving is what shortens the walks you take afterwards. And a union that reports it did nothing means the two were already together, so the number of groups does not change.

The wrong options are the mistakes with names, so read each explanation.

```quiz
? A union call reports that it changed nothing. What does that tell you?
- The structure is full and cannot take another merge.
- The two nodes are the same node.
- Something went wrong and the array is corrupt.
+ The two nodes were already in the same group, so the number of groups stays the same.
! Both roots were equal, so there was nothing to join. That is the ordinary case when a plan holds a pair twice, and it is also the signal that an edge would close a cycle. A full structure and a corrupt array are different problems, and the call is not an error.
? Which of the two fixes bounds the height of every tree, on every input?
+ Union by size.
- Path halving.
- They are equally responsible for the height.
- Neither; only reading the pairs in a good order helps.
! Attaching the smaller group under the larger is what caps the height at log base two of n, whatever order the pairs arrive in. Path halving only promises that repeated finds get cheaper, and a single find on an unlucky input can still walk a long chain. Sorting the pairs is not a fix, because the input order is not yours to choose.
? Two entries are in the same group when what is true?
- Their numbers are close to each other.
+ find on each of them returns the same root.
- They appeared on the same line of input.
- They sit next to each other in the array.
! Belonging is decided by the root, and nothing else. Numbers that are close say nothing about the groups, a single pair is only one edge of a group, and the array is a set of pointers rather than an ordering, so neighbours in the array need not be related at all.
```
