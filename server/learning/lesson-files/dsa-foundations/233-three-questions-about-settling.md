title: Three questions about settling
slug: three-questions-about-settling
kind: quiz
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Three facts first, then three questions about them.

The unsettled topic with the smallest known cost is final when you take it, because every other route to it would pass through a topic whose known cost is at least as large, and costs are never negative. The heap can hold the same topic twice, because it has no idea two entries mean one topic, and the settled flag is what makes the second entry cheap to skip. A topic with no route keeps infinity, and what the output shows for that is a decision the problem makes, not the algorithm.

Read the explanation after each answer even when you are right, because the wrong options are the mistakes with names.

```quiz
? Why is the cost of a topic final at the moment it is taken out of the heap?
- Because the heap keeps everything sorted, so the smallest entry is always the answer.
- Because every edge costs at least one hour.
+ Because any other route to that topic would have to pass through a topic whose known cost is at least as large, and costs are never negative.
- Because the topic is marked settled before its neighbours are relaxed.
! The argument is an exchange one: a cheaper route would have to leave through a topic that is still unsettled, and every unsettled topic costs at least as much as this one, so the route can only be longer. A sorted heap gives you the smallest entry, not a proof that nothing smaller exists later. Zero-cost edges break the claim that every edge costs at least one, which is why the argument needs never negative rather than positive.
? The heap holds the same topic twice, once from an early guess and once from a cheaper one. What does the code do?
+ Skips the second entry it pops, because the topic is already settled.
- Pops it twice and doubles the answer.
- Refuses to push a topic that is already in the heap.
- Deletes the older entry at the moment the cost improves.
! A heap has no way to find the older entry, so the cheap fix is to leave it there and ignore it when it comes out. That is what the settled flag, or the d > dist[u] check, is for. Refusing a second push would be a set, and a heap is a bag: it keeps every copy you put in.
? A topic has no route from topic 0. What is true about its cost when the algorithm finishes?
- It stays at zero.
- The algorithm raises an error.
- It becomes the largest edge weight in the graph.
+ It stays at infinity, and the problem's output rule decides how that is printed.
! Nothing relaxes an unreachable topic, so its entry is never written and stays at infinity. Printing -1, or None, or infinity itself is a contract the problem chooses, and the algorithm is silent about it. Choosing the largest edge weight would make an unreachable topic look like a reachable one, which is the mistake this question is for.
```
