title: Three questions about negative links
slug: three-questions-about-negative-links
kind: quiz
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Three facts first. Relaxing every edge n-1 times is enough because n-1 is the longest route that never repeats a topic, and a round where nothing changes means the work is done. One extra pass over the edges afterwards reports a cycle whose total is negative, which means no cheapest route exists at all. And Dijkstra on a graph with a reachable negative edge returns a plausible wrong list with no warning.

The wrong options are the mistakes with names, so read the explanation even when you are right.

```quiz
? Why is relaxing every edge n-1 times enough for Bellman-Ford?
- Because the heap needs n rounds to empty.
- Because each round only pushes the truth one edge further, so n rounds are needed for safety.
- Because n rounds are what detects a cycle.
+ Because n-1 is the longest route that never repeats a topic, and each round extends what is known by one edge.
! The rounds are not a safety margin, they are the exact depth of the deepest route that visits each topic once. A round extends the frontier by one edge, so after n-1 rounds every such route has been considered. One extra round beyond that is the cycle check, which is a different job.
? What does the pass after the final round actually do?
- It prints the answer.
+ It reports a negative cycle: if any edge can still improve a cost, no cheapest route exists.
- It sorts the costs into order.
- It checks that the graph is connected.
! If the rounds are finished and an edge can still lower a cost, the only way that can happen is a loop that pays you to go round it, so going round again is cheaper still and there is no cheapest route. Sorting and connectivity are different questions, and the answer was already printed by then.
? A graph has one negative edge, reachable from the start, and no negative cycle. What does Dijkstra do on it?
- It raises an error.
- It returns infinity for the affected topics.
+ It returns a wrong list with no warning.
- It refuses to run.
! The settled topic gets its cost before the negative edge can improve it, so the number is too high and the list looks ordinary. Nothing checks the weights at run time, which is why the rule is a rule: negative edges mean Dijkstra is the wrong tool, whatever the test data looks like.
```
