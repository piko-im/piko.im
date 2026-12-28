title: Three questions about the cheapest links
slug: three-questions-about-the-cheapest-links
kind: quiz
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Three facts first. Links are taken cheapest first, and a link whose ends are already in the same group is refused because it would close a loop and add cost without connecting anything new. The cost of the whole algorithm is dominated by sorting the links, not by the finds. And one group at the end means every topic is connected, while more than one means no answer exists.

Read the explanation after each answer, because the wrong options are the mistakes with names.

```quiz
? Why is a link refused when its two ends are already in the same group?
- Because it is more expensive than the links already taken.
- Because the plan allows only n-1 links in total.
+ Because it would close a loop, and a loop adds cost without connecting anything new.
- Because a link may only be used once.
! A link inside a group joins two topics that are already connected, so paying for it buys nothing. That refusal is also the signal that the edge would create a cycle. The rule is not about price or about a link count: an expensive link between two separate groups is still worth taking.
? What dominates the cost of this algorithm?
- The find calls.
- The union calls.
- Building the graph from the input.
+ Sorting the links by cost.
! Sorting m links costs m log m, and the finds and unions together are effectively linear because of the two fixes. Building the graph is one pass over the input. This is why the answer is usually written as m log m plus the union work.
? After every link has been considered, more than one group remains. What does that mean?
+ No set of links connects every topic, so there is no answer.
- The answer is the cost of the largest group.
- Some links were skipped that should have been taken.
- The sort was wrong.
! Every link was considered, so a remaining group has no link to anything else in the input at all. Reporting the cost of what was collected would answer a question nobody asked. Skipping is not the problem: a link between two groups is always taken, whatever its cost.
```
