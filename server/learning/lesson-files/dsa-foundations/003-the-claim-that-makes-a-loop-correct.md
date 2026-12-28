title: The claim that makes a loop correct
slug: the-claim-that-makes-a-loop-correct
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: what-an-algorithm-is
unit_title: WHAT AN ALGORITHM IS
unit_position: 0
unit_level: beginner

Tests tell you a loop worked on the inputs you tried, and nothing about the rest. You can know a loop is right without running it: one sentence and three checks.

The sentence is a claim that holds every time the loop reaches its top. For the loop that finds the largest number it is this: nothing in the part already examined is bigger than best. The name for it is a loop invariant.

> The usual mistake is treating the invariant as a comment you add once the code works. It is the argument you write first, and the code follows from it.

Check it in three steps. It is true before the first pass, because nothing has been examined and best is the first element. One pass keeps it true, because the element you just looked at is compared with best and replaces it when it wins. And when the loop stops, the claim plus the reason it stopped give you the answer.

| pass | examined so far | best | nothing examined beats best |
|---|---|---|---|
| 1 | 3 | 3 | true |
| 2 | 3, 9 | 9 | true |
| 3 | 3, 9, 4 | 9 | true |

Before the next lesson, write the claim for a search through a list.
