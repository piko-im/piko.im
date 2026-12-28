title: Four things stacks and queues will not let you forget
slug: four-things-about-stacks-and-queues
kind: quiz
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Four facts carry this chapter, and the questions below check them.

A stack is last in, first out: the item you push last is the item you pop first. A queue is first in, first out: the item that has waited longest leaves first. The container does not decide that, the end you take from does.

A list used as a queue is quadratic. Popping the front moves every remaining item one slot left, so draining n items costs n minus one moves, then n minus two, and so on, which totals n(n-1)/2. At 40,000 items that is just under eight hundred million moves, against forty thousand for a deque.

A counter cannot replace a stack when the question is about order. Counting brackets says ([)] is balanced, because the totals match, and the order is what makes it wrong.

The two-stack queue is the odd one: its worst single pop is O(n), because that pop tips the whole inbox over, and its amortised cost is O(1), because each element is tipped at most once.

```quiz
? Three items go into a stack in the order a, b, c. Two items are popped. Which item comes out first, and why?
- a, because it went in first
- b, because it is in the middle
+ c, because a stack hands back the most recently pushed item first
- whichever item the caller names, because a stack is indexable
! A stack is last in, first out. The item pushed last sits on top, so it is the first one pop returns, and the item pushed first is the last one out.
? A queue of n items is drained with a list and pop(0). What does each pop cost, and what does the whole drain cost?
+ O(n) per pop, about n(n-1)/2 element moves in total
- O(1) per pop, because popping a list is constant time
- O(log n) per pop, because the list is searched
- O(n) for the first pop only, then O(1)
! Removing the first element shifts every remaining element one slot left. The first pop moves n minus one, the next n minus two, and the total is n(n-1)/2, which is quadratic.
? The counter version of the bracket check answers True for ([)]. What is wrong with it?
- It pushes openings when it should pop them
- It fails on the empty string
- It counts the wrong kinds of bracket
+ It counts totals, and the question is about order
! The string has the right number of each kind of bracket in the wrong order. A counter has no memory of which bracket came last, and the stack works because it remembers the shape rather than the total.
? A queue built from two stacks tips the inbox into the outbox when a pop finds the outbox empty. Which statement about its cost is true?
- Every pop is O(1) in the worst case
+ The worst single pop is O(n) and the amortised cost is O(1)
- Every push is O(n), because the inbox is a list
- It costs O(n) amortised per operation
! The pop that tips the inbox moves everything once, so that single operation is O(n). Each element is tipped at most once in its life, so the total work stays linear and the average per operation is constant.
```
