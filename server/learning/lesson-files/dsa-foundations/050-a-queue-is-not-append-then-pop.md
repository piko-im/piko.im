title: A queue is not append then pop
slug: a-queue-is-not-append-then-pop
kind: quiz
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

A queue serves the oldest item first. The tempting implementation is append and pop, and that pair serves the wrong end.

```python
q = []
q.append(1)
q.append(2)
q.append(3)
print(q.pop())    # 3
```

A queue owes you 1 and the program printed 3, which makes it a stack.

Two fixes work. collections.deque with append and popleft, or list.pop(0). Only one of them is cheap. pop(0) moves every remaining item one slot towards the front, so n dequeues move about n squared over two items, and the cost you were trying to avoid comes back. Ten items will never show you the difference, and a hundred thousand will. The rule that keeps this straight: a queue serves from the front and a stack from the back, so the structure has to reach that end in one step.

Three questions follow.

```quiz
? What does the program in the body print?
+ 3
- 1
- 2
- It stops with an error
! pop takes from the end of the list, and 3 was the last item appended.
? Which pair is both correct for a queue and cheap?
- append and pop
- append and pop(0)
+ append and popleft on a deque
- insert(0) and pop
! A deque keeps two indices and moves nothing, so both ends cost one step.
? Why is pop(0) expensive?
- It copies the whole list first
+ It moves every remaining item one slot towards the front
- It sorts the list
- It has to search for the first item
! Removing the first item shifts the rest down by one, so a hundred thousand dequeues move about five billion items between them.
```
