title: The three parts, and the test that sorts rules
slug: the-three-parts-and-the-test
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Every greedy algorithm has three parts. Candidates, which are what you choose from. A rule that picks one at each step, looking only at what is left. And a feasibility test that says whether the pick is allowed. Greedy is the loop: pick by the rule, keep it if it is allowed, never go back.

The model is someone packing a bag who refuses to unpack. Every choice is final, so the rule is the only thing that matters.

One test separates good rules from bad ones. Does the rule look at the item, or at what the item leaves behind? The shortest meeting is short, but it is short in the middle of the day, and taking it splits the day into two pieces too small to use. The earliest-ending meeting is not necessarily short, but it leaves the largest possible remainder. A good rule measures the future, not the item.

> The shortest meeting measures the item. The earliest-ending meeting measures what is left.

Your turn. Take a rule you used this week to choose something, like the first task you open in the morning. Write what it measures: the item, or what the item leaves behind. Then write a case where measuring the item loses. If you cannot write the case, you have found a rule worth trusting.
