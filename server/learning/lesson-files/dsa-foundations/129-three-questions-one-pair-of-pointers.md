title: Three questions, one pair of pointers
slug: three-questions-one-pair-of-pointers
kind: quiz
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: linked-lists
unit_title: LINKED LISTS
unit_position: 9
unit_level: beginner

The pair of pointers is the trick I reach for first when a chain question sounds impossible. Two pointers moving at different speeds answer three questions in one pass: where the middle is, whether the chain loops, and which node sits k places from the end. For the last one, start the leader k nodes ahead and move both one node at a time. When the leader falls off the end, the follower is where you wanted it. What the trick does not give you is random access. Asking for the node at index i still costs i moves, whatever pointers you carry.

Two details decide whether the code is right. Comparing nodes uses `is` rather than `==`, because a cycle is about which object you are standing on. And every one of these functions written recursively dies on a long chain, because the recursion depth equals the node count.

```quiz
? A cycle check compares `slow is fast`. Why is `==` the wrong operator here?
- because `==` is slower on custom objects
+ because two different nodes can hold the same value, so `==` can report a cycle that is not there
- because `==` compares object identity and `is` compares values
- because `==` raises on a class without `__eq__`
! `==` falls back to comparing whatever the class defines, and the day someone adds an `__eq__` that compares values, two unrelated nodes holding the same number look like the same node.
? The leader starts k nodes ahead and both pointers then move one node at a time. When the leader runs off the end, where is the follower?
+ at the k-th node from the end
- at the head
- one node past the k-th from the end
- at the k-th node from the front
! The gap between them stays k for the whole walk, so when the leader is one past the last node the follower is k nodes back from that point.
? You write `to_list` recursively and run it on a chain of 5,000 nodes. What happens?
- it returns the list, recursion is fine at that size
- it is slower but correct
- it returns an empty list
+ RecursionError, because the depth equals the node count and Python stops at a thousand frames
! One frame per node, and Python's default limit is 1,000. The loop version returns normally on the same chain.
? Which of these does the two-speed trick not answer in one pass?
- where the middle node is
- whether the chain loops
+ the value at a given index i
- which node sits k places from the end
! Reaching index i still takes i moves. Two pointers change which questions you can ask, not how far apart two positions are in memory.
```
