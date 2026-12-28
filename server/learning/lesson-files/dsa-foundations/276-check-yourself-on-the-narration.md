title: Check yourself on the narration
slug: check-yourself-on-the-narration
kind: quiz
position: 20
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

Six questions, all answerable from this chapter.

The rules they test: the first two questions on an unfamiliar problem are what you are returning and where the brute force repeats itself. A named technique is the answer wearing a question mark, and the repair is to name the waste. The clause phrased as a question is the one that matters, and on a k-th largest problem that clause is without sorting. Two thousand random passes tell you about the region you sampled and nothing else. An invariant is worth writing only if it can be checked after every step. And when you are stuck on the last step, ask what the last operation would have been.

```quiz
? You have twenty minutes left, the problem is unfamiliar, and the panic is starting. Which two questions do you ask first, in that order?
- Which data structure fits this problem, then what is its cost?
+ What exactly am I returning in one sentence, then what does the brute force do and where does it repeat itself?
- What is the name of this pattern, then have I seen it before?
- Can I sort the input first, then can I use two pointers?
! The first finds the misreading, which is the usual reason for the panic, and the second turns a blank page into a named obstacle. Starting from a structure name assumes you already know the answer.
? A friend looks at your problem and says use a monotonic stack here. Which rung of the ladder is that, and why does it fail?
- Rung three, because it names the repeated work.
- Rung five, because it asks whether you have used all the data.
- Rung eight, because it gives you the state after the first element.
+ None of them, because it is the answer rather than a hint.
! It fails all four tests: useless to anyone who does not know the structure, wasted on anyone who does, teaches nothing transferable, and arrives with no motive. The repair is to name the obstacle, which here is rescanning to the right.
? A statement says return the k-th largest element, without sorting. Which clause is the real constraint, and what does it kill?
+ Without sorting, and it kills the copy-and-sort answer, leaving counting values or partitioning in place.
- K-th largest, and it kills any quadratic approach.
- Not the k-th distinct, and it kills using a set.
- The array itself, and it kills any recursive answer.
! The constraint is stated as a question, which is why it is easy to read past, and it is the only interesting part of the problem. The clause about distinct elements matters too, but it changes one test case rather than the approach.
? Your solution passed two thousand random tests. What do you know?
- That it is correct.
- That it is correct everywhere except at the edges.
+ That it is probably correct on the region you sampled, and nothing more.
- That the test suite is now complete.
! If the sample came from near the cases you already trusted, you have learned almost nothing, which is what happened with the triangles: two thousand passes and the answer sat in the first line as a zero.
? Two invariants for the same loop: the answer is somewhere in the array, or everything before lo is less than the target and everything from hi onwards is at least it. Which one goes above the loop?
- The first, because it is always true and therefore safe.
+ The second, because it can be checked after every iteration.
- Both, one as a comment and one as an assert.
- Neither, because invariants belong in proofs rather than in code.
! The first is true before the loop, true after every step, and can never fail, so it cannot catch a wrong line. The second separated the correct binary search from the off-by-one.
? You are stuck on the last step of a derivation. Which single question most reliably unsticks it?
+ What would the last operation have been?
- What is this technique called?
- Can I just brute force it and stop?
- What would the editorial say about this step?
! Assuming the thing is done and asking what could have produced it is the pails move, and it is the sentence an interviewer hears as experience rather than as guessing.
```
