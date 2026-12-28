title: What breaks the promise
slug: what-breaks-the-promise
kind: quiz
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

Two inputs break this chapter's promise, and neither is a bug in the code.
The first is a list that is not sorted. The converging walk discards a value because every remaining partner is no larger than the one that just failed, and without order that sentence is false, so the walk discards an answer and prints nothing.
The second is a negative number in a sum problem. Shrinking the window no longer means the total goes down, so the reason the shrink loop stops is gone, and the window walks past a stretch it should have kept.
Both failures are silent. The program runs, prints a number, and the number is wrong. That is why the question to ask before you write the loop is whether the values can go down.
> Counting moves rather than looking at the loops is the habit: a deque loop is linear because each index enters and leaves once, whatever the inner loop looks like.
Answer both questions from the body above.

```quiz
? A sum problem includes one negative number. Why does the sliding window stop being correct?
+ the total can fall when the window grows, so shrinking no longer guarantees a smaller total
- the window can grow past the goal and never come back
- negative numbers cannot be summed by a window
- the left index can move backwards
! The shrink loop exists because a smaller window means a smaller total, and one negative value breaks that sentence.
? A deque loop with a while inside a for over 100,000 items. Why is the whole scan linear?
- the inner loop always runs at most once
- deques are faster than lists
+ each index enters the deque once and leaves once
- the window is smaller than the list
! One step can pop many indices, but the total popping over the scan is bounded by the number of pushes, and there is one push per item.
```
