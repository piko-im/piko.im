title: Three questions about the route
slug: three-questions-about-the-route
kind: quiz
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Three facts first. The parent array may only be written when a cost improves, or it records the last topic that looked at a node instead of the one that made it cheaper, which can describe a loop. Parents point towards the start, so a route collected by walking them comes out backwards. And the statement fixes the output exactly: the cheapest cost on the first line, then the route from 0 to n-1, or the words no route when it cannot be reached.

Read each explanation even when you are right, because the wrong options are the mistakes with names.

```quiz
? Why may parent[v] only be written inside the branch that improves v's cost?
- Because writing it more often is slower.
+ Because otherwise the array records the last topic that looked at v, which can describe a loop, and the walk back from the target never ends.
- Because a parent must always have a smaller topic number than its child.
- Because the heap would then hold v twice.
! The parent is a record of the improvement, so it belongs to the improvement. Written on every look, it describes the most recent visitor, and the resulting pointers need not form a tree at all. A heap holding a topic twice is a real thing, but it is handled by the settled flag and has nothing to do with where the parent is written.
? A program collects the route by following parents from the target until it reaches the start. Why does it reverse the list before printing?
- Because the target has the largest topic number.
- Because the heap pops topics in order of cost.
- Because the problem asks for topics in ascending order.
+ Because parents point towards the start, so the collected list runs from the target backwards.
! Each entry points at the topic that made it cheaper, which is one step closer to the source, so the walk produces the route in reverse. Reversing has nothing to do with the numbers on the topics or the order the heap popped them, and the route is not sorted.
? Topic n-1 cannot be reached from topic 0. What does the statement require the program to print?
- Nothing, an empty file.
+ no route on one line.
- -1 on one line.
- 0 on one line.
! The statement fixes the words itself: no route on one line. A minus one is the convention in the cost-only version of this problem, where an unreachable topic prints minus one, and that is not this output shape. Printing nothing would be ambiguous with a route that simply ended, and zero is a real cost here, since weights may be zero, so it cannot stand for unreachable.
```
