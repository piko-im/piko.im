title: The stronger claim is the easier one to check
slug: the-stronger-claim
kind: reading
position: 17
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

An invariant is worth stating only if it is explicit enough to be checked at every step. The usual advice is to state the weakest one that does the job. This is where that fails.

Take binary search for the first position whose value is at least the target. The weak invariant says the answer, if it exists, is somewhere in the array. It never tells you whether the line you just wrote was legal. The strong invariant says everything before lo is less than the target and everything from hi onwards is at least it. That one can be checked after every iteration, which is how I found the off-by-one that had been sitting in my search for a week.

Run the code and read the four lines. The correct version holds the invariant at every step. The broken one prints the same answer as the correct version for one target, and the check stays silent, then fails on the other.
