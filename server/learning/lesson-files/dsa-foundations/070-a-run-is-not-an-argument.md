title: A run is not an argument
slug: a-run-is-not-an-argument
kind: reading
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

None of it says the work is correct.

A program that runs has proved one thing: it ran, on the inputs you gave it. It can still be a lie in three ways: a wrong answer on an input you did not try, no answer because it never finishes, and the version that ships right on everything you tried.

Correctness is a claim about every allowed input, so no number of runs settles it. The argument has a shape: a claim that holds after each step, a base case, a step that keeps the claim true, and an ending that turns the claim into the answer. I worked that argument on the birthday problem: after k students, a match among those k has already been returned.

You will not write proofs. You will hunt the counterexample: the empty list, one item, all equal, sorted and reversed, the duplicate that is not adjacent, the last index. Get it right before you make it fast, because a wrong answer in constant time is worse than a right answer in n squared.

Write the argument for the function you wrote in this chapter in five lines: the claim, the base case, the step, the ending.
