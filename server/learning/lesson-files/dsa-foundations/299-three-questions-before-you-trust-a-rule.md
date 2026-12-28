title: Three questions before you trust a rule
slug: three-questions-before-you-trust-a-rule
kind: reading
position: 17
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Three questions, in order. Can I state the exchange argument in two sentences? If yes, write the code. If no, can I find a counterexample with three or four items by hand? If I can, greedy is out and the problem is probably dynamic programming. If I can find neither, treat it as dynamic programming, because a correct slow answer beats a fast wrong one and the fast one will not announce itself.

Two rules are worth keeping because they are right in a surprising number of problems. Sort by end time for anything about maximising non-overlapping intervals. Sort by start time, then merge while the next start is at or before the current end, for anything about merging ranges.

One more check is available, and it is the one I run when I am unsure: write the slow correct version and compare the two on random small inputs. Every subset of eleven meetings is 2,048 cases, which a laptop finishes before you look away, and any disagreement is a counterexample with a witness.

> A brute force that agrees on ten thousand random inputs is evidence. The exchange argument is the proof.

Your turn. Take a greedy rule you have written and answer the three questions in writing. If the answer is no, no, no, write the brute force and run both on twenty small inputs.
