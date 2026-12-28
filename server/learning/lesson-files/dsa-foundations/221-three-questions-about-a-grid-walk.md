title: Three questions about a grid walk
slug: three-questions-about-a-grid-walk
kind: quiz
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Three facts first. A cell marked when it is popped rather than queued still gets the right distance, because the extra entries repeat work instead of changing answers. An unreachable goal is only known once the queue has emptied. And a route through nine cells is eight moves.

Two programs in this chapter pass a small test and one of them is wrong. The questions below are those two bugs wearing a grid, plus the off-by-one that costs the most marks in contests.

```quiz
? A program marks a cell when it pops it from the queue instead of when it queues it. On a grid it returns the correct distance every time. Why?
+ Because a cell can enter the queue at most once per open neighbour, which is four, so the answers stay right and only the amount of work grows.
- Because a grid has no cycles, so no cell can be reached twice.
- Because the queue silently drops duplicate cells.
- Because the distance is read when the cell is popped, so the order does not matter.
! The extra entries duplicate work, not distances, so every test that checks answers passes. What grows is the queue and the number of pops, and on a dense graph that factor is the whole graph rather than four. A deque keeps everything you put in it, so nothing is dropped.
? Your grid walk finds no route to the goal. When does the program print -1?
- As soon as it looks at a blocked neighbour.
- When the start and the goal are the same cell.
+ After the queue empties and the goal was never reached.
- When the grid contains no open cells at all.
! An unreachable goal is only known once the search has exhausted everything the start can reach, which is exactly when the queue empties. Printing inside the neighbour loop reports no route the first time any cell has a blocked neighbour, which is most cells. Start equal to goal is zero steps, not a failure.
? The shortest route from the start to the goal passes through nine cells, including both ends. How many steps does the answer ask for?
- 9
- 10
- It depends on the grid size.
+ 8
! Steps are moves between cells, so nine cells means eight moves. A program that returns len(path) is wrong by one on every non-trivial test, and that is the single most common wrong answer on this problem. Nine counts the cells, and ten counts the cells and the gaps between them.
```
