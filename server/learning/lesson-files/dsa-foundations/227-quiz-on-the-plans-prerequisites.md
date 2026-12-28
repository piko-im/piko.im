title: Three questions about the plan's prerequisites
slug: quiz-on-the-plans-prerequisites
kind: quiz
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Margin holds a list of topics, and each topic may need another one first, so the plan is a directed graph and this chapter has been walking it all along.

Three facts. Kahn's algorithm places exactly the topics whose prerequisites all clear, so anything left over is in a loop. The topics with nothing left to wait for are the frontier of an ordering, not a distance. And a visited set cannot tell a topic you are standing on from one you finished, which is why a loop slips past it.

```quiz
? Margin's topic graph has fifteen topics. You run Kahn's algorithm and it places twelve of them before the queue empties. What does that tell you?
- Three topics have no prerequisites, so they were skipped.
- The queue was too small and three topics were dropped.
- Three topics are unreachable from the first topic you started at.
+ The remaining three are in a cycle, so no order exists that places every topic.
! Kahn's algorithm places exactly the topics whose prerequisites eventually all clear, so anything left over never cleared, which happens only when those topics depend on each other in a loop. A topic with no prerequisites is placed first rather than skipped, and every topic gets placed regardless of where the walk started.
? Margin needs to answer one question for the reader each morning: what can I study next? Which walk answers it?
+ A topological order, taking the topics whose prerequisites are all marked done.
- A breadth-first walk from the first topic in the list.
- A depth-first walk with three colours.
- A shortest path from the topic studied most recently.
! The answer is the set of topics with nothing left to wait for, which is the frontier of an ordering rather than a distance. Breadth-first gives how many prerequisites away a topic is, which is a different question, and three colours answer whether a loop exists, which is a third.
? A program detects cycles in the prerequisite graph with a visited set, and reports that a graph with a loop has no cycle. Why?
- It marks each topic too early, before its prerequisites are checked.
- A set stores topics in the wrong order.
+ A visited set cannot tell a topic on the current path from one already finished, so the edge that closes the loop is skipped.
- It never visits topics that have no prerequisites.
! When the walk arrives back at a topic it is still standing on, that topic is already in the set, so the edge looks like an ordinary repeat visit and gets skipped. Three states separate on the path from finished. Marking a topic too early costs work rather than correctness, and a set has no order to get wrong.
```
