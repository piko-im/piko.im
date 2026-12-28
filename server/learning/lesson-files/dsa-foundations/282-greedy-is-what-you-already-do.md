title: Greedy is what you already do
slug: greedy-is-what-you-already-do
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

You already think greedily. At a food stall you join the shortest queue. Packing a bag, you take the bulkiest thing that fits first. Neither choice looks ahead, and both are usually fine. I am Pranjal, and the code in this chapter is mostly Aryan's, so where it is his I say so.

That is the danger. A greedy algorithm takes the best-looking choice at every step and never reconsiders. When it is right it is twenty lines and faster than anything else here. When it is wrong it is still twenty lines, still returns an answer, and nothing raises.

We leave out matroids, the formal answer to when greedy is guaranteed. What you need is one problem where the rule is provably right, one where an obvious rule is provably wrong, and a habit for telling them apart.

> Greedy failures are silent, and a wrong rule passes your examples, because you invented them with the same intuition that produced the rule.

Your turn. Write down three decisions you made today that looked only one step ahead: which queue, which route, which task first. For each, write the case where the one-step choice was wrong, and keep the list.
