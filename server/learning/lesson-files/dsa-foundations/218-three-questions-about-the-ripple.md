title: Three questions about the ripple
slug: three-questions-about-the-ripple
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Three facts, stated once, then three questions about them. Read the facts first and the questions take a minute.

A queue hands nodes back in order of distance, so the first time a node arrives it has arrived by a shortest route. A distance dictionary that doubles as the visited set has no entry at all for a node the walk never reached. And an undirected edge sits in both nodes' lists, so the inner loop examines it twice, once from each end.

If you get one wrong, the explanation names the wrong mental model rather than repeating the right answer. That is the part worth reading twice, because knowing which mistake you made is worth more than knowing you made one.

```quiz
? Why does breadth-first search give the fewest steps from a start, where depth-first search does not?
- Because a queue is a faster data structure than a stack.
- Because breadth-first marks nodes as visited and depth-first does not.
+ Because nodes leave the queue in order of distance, so the first time a node arrives is by a shortest route.
- Because depth-first can only be written with recursion, which is slower.
! The queue holds nodes in non-decreasing distance order, so the first arrival at a node is its cheapest. Depth-first marks a node on whatever route it happened to take, and on the graph in this chapter it labelled a one-edge neighbour as three steps away. How fast the container is, and whether nodes are marked at all, do not decide the order nodes come out in.
? The graph has two separate pieces, {0: [1], 1: [0]} and {2: [3], 3: [2]}. You call bfs_distance(two_pieces, 0) and then read d[2]. What happens?
+ It raises KeyError, because no key was ever written for node 2.
- It returns 2, the distance between the pieces.
- It returns None, because the node was not reached.
- It returns infinity, the distance to an unreachable node.
! The distance dictionary is also the visited set, so an unreached node has no entry at all rather than a large value. None is what d.get(2) gives, and infinity is what a different implementation would promise. Pick one contract and write it down.
? A full breadth-first walk over a graph with five undirected edges examines ten adjacency entries. Where does the second five come from?
- The graph really has ten edges.
- Every node is queued twice, once on the way in and once on the way out.
- The dictionary is written twice per node.
+ Each undirected edge is stored and examined once from each end.
! An undirected edge appears in both nodes' lists, so the inner loop sees it from both ends. That doubling is why the cost is written V + 2E and why the shorthand keeps both letters. Queuing a node once per edge pointing at it is a different bug, and it costs far more than double.
```
